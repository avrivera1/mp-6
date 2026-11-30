import "./globals.css";

export const metadata = {
  title: "CS 303 · OAuth",
  description: "Simple OAuth sign-in with Google",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
