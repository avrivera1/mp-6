// Shared failure state for the callback page (denied, invalid state, API error).
export default function Notice({ message }) {
  return (
    <main className="card">
      <p>{message}</p>
      <a className="link" href="/">Back</a>
    </main>
  );
}
