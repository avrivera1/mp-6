import { Suspense } from "react";
import { cookies } from "next/headers";
import Notice from "@/components/Notice";
import Profile from "@/components/Profile";
import {
  exchangeCodeForToken,
  fetchProfile,
  STATE_COOKIE,
} from "@/lib/google";

// Steps 5-11: Google redirects back here with ?code=...&state=... (or ?error=).
// Runs on the server, so the client secret never reaches the browser. Nothing
// is stored: the authorization code is single-use, so a refresh fails the
// exchange and the user signs in again, which the spec allows.
async function CallbackResult({ searchParams }) {
  const { code, state, error } = await searchParams;
  const expectedState = (await cookies()).get(STATE_COOKIE)?.value;

  // User clicked "Cancel"/"Deny" on Google's consent screen.
  if (error) {
    return <Notice message="Sign-in was cancelled." />;
  }

  // Reject anything that didn't originate from our own login route.
  if (!code || !state || state !== expectedState) {
    return <Notice message="Invalid sign-in request. Please try again." />;
  }

  try {
    const accessToken = await exchangeCodeForToken(code);
    const profile = await fetchProfile(accessToken);
    return <Profile profile={profile} />;
  } catch (err) {
    // Log details server-side only; don't leak them to the page.
    console.error(err);
    return <Notice message="Something went wrong signing you in." />;
  }
}


export default function CallbackPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <main className="card">
          <p className="muted">Signing you in…</p>
        </main>
      }
    >
      <CallbackResult searchParams={searchParams} />
    </Suspense>
  );
}