"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>Home Page</h1>

      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <Link href="/about">Go About</Link>
        <Link href="/contact">Go Contact</Link>
        <Link href="/product/123">Go Product 123</Link>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <h2>API Data:</h2>
      <p>Name: {user?.name}</p>
      <p>Role: {user?.role}</p>
    </main>
  );
}
