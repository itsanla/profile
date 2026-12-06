"use client";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api-client";

// Form masuk panel admin: kredensial sama dengan Basic Auth API; 5 kali salah mengunci 15 menit.
export default function LoginForm({ onMasuk }: { onMasuk: (username: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const kirim = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const r = await api<{ user: { username: string } }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      onMasuk(r.user.username);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", alignContent: "center", gap: 16, padding: 24, background: "var(--mist)" }}>
      <Link href="/" className="admin-btn secondary" style={{ padding: "6px 14px", justifySelf: "start", width: "fit-content" }}>
        ← Back to site
      </Link>
      <form onSubmit={kirim} className="gw" style={{ width: "100%", maxWidth: 400, padding: 32 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon-192.png" alt="" width={40} height={40} style={{ borderRadius: 10 }} />
        <h1 className="font-serif-display" style={{ fontSize: 28, letterSpacing: -0.6, marginTop: 16 }}>
          Site admin
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 14, margin: "4px 0 24px" }}>Sign in to edit everything on the site.</p>
        {error && (
          <div className="admin-flash error" role="alert">
            {error}
          </div>
        )}
        <div className="admin-row">
          <label className="admin-label" htmlFor="username">
            Username
          </label>
          <input id="username" className="admin-input" autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className="admin-row">
          <label className="admin-label" htmlFor="password">
            Password
          </label>
          <input id="password" className="admin-input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="admin-btn" disabled={loading} style={{ width: "100%", justifyContent: "center", padding: 12 }}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
