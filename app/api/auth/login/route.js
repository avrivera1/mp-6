import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { buildAuthUrl, STATE_COOKIE } from "@/lib/google";

// Steps 1-3: the "Sign in" link lands here. We create a fresh `state`, remember
// it in a short-lived cookie, and bounce the browser to Google.
export async function GET() {
  const state = randomUUID();

  (await cookies()).set(STATE_COOKIE, state, {
    httpOnly: true, // not readable from client-side JS
    sameSite: "lax", // "strict" would drop it on the redirect back from Google
    secure: process.env.NODE_ENV === "production", // local dev runs on plain http
    maxAge: 60 * 10, // the flow should finish in minutes
    path: "/",
  });

  redirect(buildAuthUrl(state));
}
