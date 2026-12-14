// Resource Library access. The full guides and tools are for EPA clients:
// a visitor requests a code, Emily gets on a call with them, and she shares
// the code (env RESOURCES_ACCESS_CODE, set in Vercel).
//
// The cookie holds a hash of the current code, not a plain "yes". Changing
// the code in Vercel therefore locks out every browser that unlocked with the
// old one, which is how Emily revokes access. The cookie name changed when
// the instant-unlock form was retired, so those old cookies no longer work.

export const ACCESS_COOKIE = "epa_library_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 90; // 90 days

export function normalizeCode(code: string): string {
  return code.trim().toLowerCase();
}

// Web Crypto works in both the proxy and route handlers.
export async function accessToken(code: string): Promise<string> {
  const data = new TextEncoder().encode(`epa-library:${normalizeCode(code)}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// True only when the cookie matches the code currently set in Vercel.
// No code set means nobody gets in (fail closed).
export async function hasAccess(cookieValue: string | undefined): Promise<boolean> {
  const code = process.env.RESOURCES_ACCESS_CODE;
  if (!code || !cookieValue) return false;
  return cookieValue === (await accessToken(code));
}
