import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
          <Link href="/" style={{ marginRight: 12 }}>Home</Link>
          <Link href="/about" style={{ marginRight: 12 }}>About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/product/123" style={{ marginLeft: 12 }}>Product 123</Link>
        </nav>
        <div>{children}</div>
      <Link href="/api/users" style={{ marginLeft: 12 }}>API Users</Link>
      </body>
    </html>

  );
}
