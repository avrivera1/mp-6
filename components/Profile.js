export default function Profile({ profile }) {
  const { name, email, picture } = profile;

  return (
    <main className="card">
      {picture && (
        // Plain <img> avoids configuring next/image for Google's CDN domain.
        // no-referrer: Google's avatar host sometimes rejects requests with a
        // referrer, and it keeps this page's URL (which contains the auth
        // code) from being sent anywhere.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="avatar"
          src={picture}
          alt=""
          width={96}
          height={96}
          referrerPolicy="no-referrer"
        />
      )}
      <h1>{name}</h1>
      <p className="muted">{email}</p>
      {/* No session exists, so "sign out" just returns to the start. */}
      <a className="link" href="/">Sign out</a>
    </main>
  );
}
