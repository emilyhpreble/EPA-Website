"use client";

import { useState } from "react";

export function LoginForm() {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(false);
    const res = await fetch("/api/dashboard-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    setLoading(false);
    if (res.ok) location.reload();
    else setError(true);
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-sm">
      <label className="block text-sm text-plum" htmlFor="pw">
        Password
      </label>
      <input
        id="pw"
        type="password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        autoFocus
        className="mt-2 w-full border-b border-plum/40 bg-transparent py-3 text-lg text-plum focus:border-coral focus:outline-none"
      />
      {error && <p className="mt-3 text-sm text-coral-dark">That password didn&apos;t work.</p>}
      <button
        type="submit"
        disabled={loading || !pw}
        className="mt-8 w-full rounded-full bg-plum px-8 py-4 text-sm font-semibold uppercase tracking-wider text-cream hover:bg-coral disabled:opacity-50"
      >
        Open the dashboard
      </button>
    </form>
  );
}
