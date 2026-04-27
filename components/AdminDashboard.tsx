"use client";

import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import MediaUploadPanel from "@/components/MediaUploadPanel";

interface LeadRow {
  _id?: string;
  fullName: string;
  phone: string;
  service: string;
  type: string;
  createdAt?: string;
}

interface DashboardData {
  stats: {
    totalLeads: number;
    totalProperties: number;
    totalProjects: number;
    totalBlogs: number;
    recentLeads: LeadRow[];
  };
}

const propertyTemplate = JSON.stringify(
  {
    title: "New Plot - Example",
    location: "Kalaburagi",
    type: "plot",
    price: 3500000,
    areaSqft: 1800,
    description: "Property description",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
    status: "available",
    featured: false,
    mapUrl: "https://maps.google.com/?q=Kalaburagi"
  },
  null,
  2
);

const projectTemplate = JSON.stringify(
  {
    title: "Project Name",
    category: "construction",
    location: "Kalaburagi",
    problem: "Client challenge",
    solution: "Execution solution",
    outcome: "Measured outcome",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80"
  },
  null,
  2
);

const blogTemplate = JSON.stringify(
  {
    slug: "new-post-slug",
    title: "New Blog Title",
    excerpt: "Summary line for SEO",
    coverImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    tags: ["Construction", "Kalaburagi"],
    content: "Long-form content here."
  },
  null,
  2
);

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const role = session?.user?.role;
  const canEdit = role ? ["editor", "admin", "superadmin"].includes(role) : false;
  const [data, setData] = useState<DashboardData | null>(null);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [propertyPayload, setPropertyPayload] = useState(propertyTemplate);
  const [projectPayload, setProjectPayload] = useState(projectTemplate);
  const [blogPayload, setBlogPayload] = useState(blogTemplate);

  async function fetchDashboard() {
    setError("");
    setLoading(true);

    try {
      const [statsResponse, leadsResponse] = await Promise.all([fetch("/api/admin/stats"), fetch("/api/leads")]);

      if (!statsResponse.ok || !leadsResponse.ok) {
        throw new Error("Unauthorized or failed to load dashboard data.");
      }

      const stats = await statsResponse.json();
      const leadsData = await leadsResponse.json();
      setData(stats);
      setLeads(leadsData.items || []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      fetchDashboard();
    }
  }, [status]);

  async function createItem(endpoint: string, payload: string) {
    setError("");
    setMessage("");

    try {
      const parsed = JSON.parse(payload);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(parsed)
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to create item");
      }

      setMessage("Created successfully.");
      await fetchDashboard();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Invalid payload");
    }
  }

  if (status === "loading") {
    return (
      <section className="section">
        <div className="container">Loading session...</div>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="section">
        <div className="container">Please sign in to continue.</div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="admin-header-row">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="muted">
              Signed in as {session.user?.email} ({session.user?.role})
            </p>
          </div>
          <div className="hero-actions">
            <button className="button button-secondary" onClick={fetchDashboard}>
              Refresh
            </button>
            <button className="button button-secondary" onClick={() => signOut({ callbackUrl: "/" })}>
              Logout
            </button>
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}

        {loading ? (
          <p>Loading dashboard data...</p>
        ) : (
          <>
            {data && (
              <div className="stats-grid">
                <article className="stat-card">
                  <p>Total Leads</p>
                  <h2>{data.stats.totalLeads}</h2>
                </article>
                <article className="stat-card">
                  <p>Total Properties</p>
                  <h2>{data.stats.totalProperties}</h2>
                </article>
                <article className="stat-card">
                  <p>Total Projects</p>
                  <h2>{data.stats.totalProjects}</h2>
                </article>
                <article className="stat-card">
                  <p>Total Blogs</p>
                  <h2>{data.stats.totalBlogs}</h2>
                </article>
              </div>
            )}

            <article className="card">
              <h3>All Leads</h3>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Service</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead._id || `${lead.phone}-${lead.createdAt}`}>
                        <td>{lead.fullName}</td>
                        <td>{lead.phone}</td>
                        <td>{lead.service}</td>
                        <td>{lead.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {canEdit ? (
              <>
                <MediaUploadPanel />

                <div className="dual-grid">
                  <article className="card">
                    <h3>Add Property</h3>
                    <textarea rows={14} value={propertyPayload} onChange={(e) => setPropertyPayload(e.target.value)} />
                    <button className="button button-primary" onClick={() => createItem("/api/admin/properties", propertyPayload)}>
                      Save Property
                    </button>
                  </article>

                  <article className="card">
                    <h3>Add Project</h3>
                    <textarea rows={14} value={projectPayload} onChange={(e) => setProjectPayload(e.target.value)} />
                    <button className="button button-primary" onClick={() => createItem("/api/admin/projects", projectPayload)}>
                      Save Project
                    </button>
                  </article>
                </div>

                <article className="card">
                  <h3>Add Blog Post</h3>
                  <textarea rows={14} value={blogPayload} onChange={(e) => setBlogPayload(e.target.value)} />
                  <button className="button button-primary" onClick={() => createItem("/api/admin/blog", blogPayload)}>
                    Save Blog
                  </button>
                </article>
              </>
            ) : (
              <article className="card">
                <h3>Read-Only Access</h3>
                <p className="muted">
                  Your role is {role}. Content creation and media upload are enabled for editor/admin/superadmin only.
                </p>
              </article>
            )}
          </>
        )}
      </div>
    </section>
  );
}
