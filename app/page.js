export default function Home() {
  return (
    <main className="card">
      <h1>Simple OAuth</h1>
      <p className="muted">Sign in to see your profile.</p>
      {/* Plain <a>, not next/link: this is a route handler that sets a cookie
          and redirects off-site, so it must never be prefetched or
          client-side navigated. */}
      <a className="button" href="/api/auth/login">Sign in with Google</a>
    </main>
  );
}
