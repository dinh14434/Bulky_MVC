"use client";

import { useState } from "react";
import site from "@/content/site.json";
import { Card } from "@/components/ui";

const RATE_LIMIT_SECONDS = 30;

export function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (form.company) {
      setStatus("Submission blocked.");
      return;
    }

    if (!form.name || !form.email || !form.message) {
      setStatus("Please complete all required fields.");
      return;
    }

    const lastSubmit = localStorage.getItem("contact-last-submit");
    if (lastSubmit && Date.now() - Number(lastSubmit) < RATE_LIMIT_SECONDS * 1000) {
      setStatus("Please wait a bit before sending another message.");
      return;
    }

    localStorage.setItem("contact-last-submit", String(Date.now()));
    setStatus("Message ready. Please use the mailto link below to send.");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Name</label>
            <input
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              placeholder="Your name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Email</label>
            <input
              type="email"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              placeholder="you@example.com"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Message</label>
            <textarea
              className="mt-2 min-h-[140px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              placeholder="Share your hiring needs or project goals."
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              required
            />
          </div>
          <div className="hidden">
            <label>Company</label>
            <input
              value={form.company}
              onChange={(event) => setForm({ ...form, company: event.target.value })}
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <button
            type="submit"
            className="focus-ring w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            Submit message
          </button>
          {status ? <p className="text-sm text-slate-600 dark:text-slate-300">{status}</p> : null}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Spam protection: honeypot + basic rate limiting simulation.
          </p>
        </form>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Direct contact</h3>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Email and social links for faster response.</p>
        <div className="mt-5 space-y-3 text-sm">
          <a className="focus-ring block" href={`mailto:${site.social.email}`}>
            {site.social.email}
          </a>
          <a className="focus-ring block" href={site.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="focus-ring block" href={site.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </Card>
    </div>
  );
}
