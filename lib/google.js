const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo";

// Read-only identity scopes. This is the least we can ask for and still get
// name, email, and picture (principle of least privilege per the spec).
const SCOPES = ["openid", "email", "profile"];

export const STATE_COOKIE = "oauth_state";

// Fail loudly at request time if a variable is missing (common on a fresh
// Vercel deploy) instead of sending "undefined" to Google.
function env(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

// Steps 2-3: the URL we send the browser to. `state` is a random value that
// we also store in a cookie; the callback compares the two to confirm the
// flow started in this browser (CSRF protection).
export function buildAuthUrl(state) {
  const params = new URLSearchParams({
    client_id: env("GOOGLE_CLIENT_ID"),
    redirect_uri: env("GOOGLE_REDIRECT_URI"),
    response_type: "code",
    scope: SCOPES.join(" "),
    state,
  });
  return `${AUTH_URL}?${params}`;
}

// Steps 7-8: server-to-server exchange of the one-time authorization code for
// an access token. This is the only place the client secret is used.
export async function exchangeCodeForToken(code) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env("GOOGLE_CLIENT_ID"),
      client_secret: env("GOOGLE_CLIENT_SECRET"),
      redirect_uri: env("GOOGLE_REDIRECT_URI"), // must match the auth request exactly
      grant_type: "authorization_code",
    }),
    cache: "no-store", // never cache anything involving tokens
  });
  if (!res.ok) throw new Error(`Token exchange failed (${res.status})`);

  const { access_token } = await res.json();
  return access_token;
}

// Steps 9-10: use the access token to read the signed-in user's profile.
export async function fetchProfile(accessToken) {
  const res = await fetch(USERINFO_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Profile request failed (${res.status})`);

  return res.json(); // { sub, name, email, picture, ... }
}
