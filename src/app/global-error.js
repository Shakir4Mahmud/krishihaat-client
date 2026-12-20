"use client";

import { useEffect } from "react";

export default function GlobalError({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#f8f6f0", color: "#1d3325", fontFamily: "sans-serif" }}>
        <div style={{ maxWidth: "32rem", padding: "2rem", textAlign: "center" }}>
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#2f6b46" }}>KrishiHaat</p>
          <h1 style={{ fontSize: "1.8rem", margin: "0.75rem 0" }}>The market is temporarily unavailable</h1>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#6b756c" }}>
            An unexpected error stopped this page from loading. Please try again shortly.
          </p>
          <button
            onClick={() => retry()}
            style={{ marginTop: "1.5rem", border: 0, borderRadius: "999px", background: "#1d3325", color: "white", padding: "0.75rem 1.5rem", fontSize: "0.875rem", cursor: "pointer" }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
