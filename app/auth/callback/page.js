import { cookies } from "next/headers";
import Notice from "@/components/Notice";
import Profile from "@/components/Profile";
import {
  exchangeCodeForToken,
  fetchProfile,
  STATE_COOKIE,
} from "@/lib/google";

// Steps 5-11: Google redirects back here with ?code=...&state=... (or ?error=).
// This is a server component, so the token exchange runs on the server and the
// client secret never reaches the browser. We render the profile directly and
// store nothing: the authorization code is single-use, so a refresh fails the
// exchange and the user has to sign in again. That's the behavior the spec allows.
export default async function CallbackPage({ searchParams }) {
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
