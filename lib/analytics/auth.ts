// The dashboard is private: one password, set in Vercel as
// DASHBOARD_PASSWORD. The browser keeps a cookie holding a hash of it.

export const DASH_COOKIE = "epa_dashboard";

export async function dashToken(): Promise<string | null> {
  const pw = process.env.DASHBOARD_PASSWORD;
  if (!pw) return null;
  const data = new TextEncoder().encode(`epa-dashboard|${pw}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}
