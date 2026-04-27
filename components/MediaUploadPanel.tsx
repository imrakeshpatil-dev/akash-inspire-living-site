"use client";

import { useState } from "react";

type Provider = "cloudinary" | "s3";

interface UploadResult {
  fileName: string;
  url: string;
}

export default function MediaUploadPanel() {
  const [provider, setProvider] = useState<Provider>("cloudinary");
  const [folder, setFolder] = useState("properties");
  const [files, setFiles] = useState<FileList | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<UploadResult[]>([]);

  async function uploadToCloudinary(file: File) {
    const signRes = await fetch("/api/upload/cloudinary-sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder })
    });

    if (!signRes.ok) {
      const err = await signRes.json();
      throw new Error(err.error || "Cloudinary signing failed");
    }

    const signed = await signRes.json();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", signed.apiKey);
    formData.append("timestamp", String(signed.timestamp));
    formData.append("signature", signed.signature);
    formData.append("folder", signed.folder);

    const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/auto/upload`, {
      method: "POST",
      body: formData
    });

    if (!uploadRes.ok) {
      const err = await uploadRes.text();
      throw new Error(`Cloudinary upload failed: ${err.slice(0, 200)}`);
    }

    const uploadJson = await uploadRes.json();
    return uploadJson.secure_url as string;
  }

  async function uploadToS3(file: File) {
    const signRes = await fetch("/api/upload/s3-presign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: file.name,
        contentType: file.type || "application/octet-stream",
        folder
      })
    });

    if (!signRes.ok) {
      const err = await signRes.json();
      throw new Error(err.error || "S3 presign failed");
    }

    const signed = await signRes.json();
    const uploadRes = await fetch(signed.uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": file.type || "application/octet-stream"
      },
      body: file
    });

    if (!uploadRes.ok) {
      throw new Error(`S3 upload failed with status ${uploadRes.status}`);
    }

    return signed.fileUrl as string;
  }

  async function onUpload() {
    if (!files || files.length === 0) {
      setError("Select at least one file.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const list = Array.from(files);
      const uploaded: UploadResult[] = [];

      for (const file of list) {
        const url = provider === "cloudinary" ? await uploadToCloudinary(file) : await uploadToS3(file);
        uploaded.push({ fileName: file.name, url });
      }

      setResults((prev) => [...uploaded, ...prev]);
      setFiles(null);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <article className="card">
      <h3>Media Upload Pipeline</h3>
      <p className="muted">Upload once and use returned URLs in property/project/blog payloads.</p>

      <div className="form-grid">
        <label>
          Provider
          <select value={provider} onChange={(e) => setProvider(e.target.value as Provider)}>
            <option value="cloudinary">Cloudinary (signed upload)</option>
            <option value="s3">Amazon S3 (presigned PUT)</option>
          </select>
        </label>

        <label>
          Folder
          <input value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="properties" />
        </label>
      </div>

      <label>
        Select Images/Videos
        <input type="file" multiple accept="image/*,video/*" onChange={(e) => setFiles(e.target.files)} />
      </label>

      <button className="button button-primary" onClick={onUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload Media"}
      </button>

      {error && <p className="form-error">{error}</p>}

      {results.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>File</th>
                <th>URL</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={`${result.fileName}-${result.url}`}>
                  <td>{result.fileName}</td>
                  <td className="url-cell">{result.url}</td>
                  <td>
                    <button
                      className="button button-secondary"
                      onClick={() => navigator.clipboard.writeText(result.url)}
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}
