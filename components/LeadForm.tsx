"use client";

import { FormEvent, useState } from "react";
import { ServiceCategory } from "@/lib/types";

interface Props {
  type: "quote" | "site-visit";
  service?: ServiceCategory;
  title?: string;
}

const defaultState = {
  fullName: "",
  phone: "",
  email: "",
  service: "construction" as ServiceCategory,
  message: "",
  budget: "",
  location: "",
  source: "website"
};

export default function LeadForm({ type, service, title }: Props) {
  const [form, setForm] = useState({ ...defaultState, service: service || defaultState.service });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ...form, type })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to submit lead.");
      }

      setStatus("success");
      setForm({ ...defaultState, service: service || defaultState.service });
    } catch (submitError) {
      setStatus("error");
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    }
  }

  return (
    <form
      className="premium-surface rounded-2xl border border-black/10 bg-white p-6 shadow-luxe"
      onSubmit={onSubmit}
    >
      <h3 className="mb-5 text-2xl font-semibold tracking-tight text-charcoal">
        {title || (type === "quote" ? "Get Free Quote" : "Book Site Visit")}
      </h3>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm text-charcoal/75">
          Full Name
          <input
            required
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm text-charcoal/75">
          Phone
          <input
            required
            minLength={10}
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm text-charcoal/75">
          Email (Optional)
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm text-charcoal/75">
          Service
          <select
            value={form.service}
            onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value as ServiceCategory }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          >
            <option value="construction">Construction</option>
            <option value="interiors">Interiors</option>
            <option value="real-estate">Real Estate</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm text-charcoal/75">
          Budget
          <input
            placeholder="e.g. 50L - 80L"
            value={form.budget}
            onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm text-charcoal/75">
          Location
          <input
            placeholder="Kalaburagi"
            value={form.location}
            onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />
        </label>
      </div>

      <label className="mt-4 grid gap-1 text-sm text-charcoal/75">
        Requirement
        <textarea
          required
          minLength={8}
          rows={4}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Tell us your requirement in detail"
          className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="premium-gold-glow mt-5 inline-flex rounded-xl bg-charcoal px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition duration-200 hover:shadow-[0_0_0_4px_rgba(198,169,107,0.18)]"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Submitting..." : type === "quote" ? "Get Quote" : "Book Visit"}
      </button>

      {status === "success" && (
        <p className="mt-3 text-sm font-medium text-forest">Submitted successfully. Our team will call you shortly.</p>
      )}
      {status === "error" && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
    </form>
  );
}
