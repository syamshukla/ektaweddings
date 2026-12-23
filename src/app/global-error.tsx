"use client";

import Link from "next/link";

/* Catches errors in the root layout itself, so it must ship its own <html>. */
export default function GlobalError() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f3ec",
          color: "#1b1816",
          fontFamily: "Georgia, serif",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 400 }}>Something went wrong.</h1>
          <Link href="/" style={{ color: "#1b1816" }}>Back to Ekta Weddings</Link>
        </div>
      </body>
    </html>
  );
}
