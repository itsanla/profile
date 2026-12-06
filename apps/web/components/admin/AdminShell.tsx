"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { SECTION_SCHEMAS } from "@/lib/admin-schema";
import LoginForm from "./LoginForm";

interface MeResponse {
  user: { username: string };
}

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    api<MeResponse>("/api/auth/me")
      .then((r) => {
        setUser(r.user);
        setChecking(false);
      })
      .catch(() => setChecking(false));
  }, []);

  const onLogout = async () => {
    try {
      await api<{ ok: true }>("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setUser(null);
  };

  if (!checking && !user) return <LoginForm onMasuk={(username) => setUser({ username })} />;

  if (checking || !user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--muted)",
          fontSize: 14,
        }}
      >
        Checking session…
      </div>
    );
  }

  const link = (href: string, label: string) => {
    const active =
      pathname === href || (href !== "/admin" && pathname?.startsWith(href));
    return (
      <Link
        href={href}
        className={`admin-link${active ? " active" : ""}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-header-nav">
          <Link
            href="/admin"
            className="nav-logo"
            style={{ color: "var(--text)", marginRight: 12 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon-192.png" alt="" width={28} height={28} style={{ borderRadius: 8 }} />
            Admin
          </Link>
          {link("/admin", "Dashboard")}
          {link("/admin/projects", "Projects")}
          {link("/admin/blog", "Blog")}
        </div>
        <div className="admin-header-nav">
          <span style={{ fontSize: 13, color: "var(--muted)" }}>
            {user.username}
          </span>
          <Link href="/" className="admin-btn secondary" style={{ padding: "6px 14px" }}>
            ← Back to site
          </Link>
          <button
            type="button"
            className="admin-btn secondary"
            onClick={onLogout}
            style={{ padding: "6px 14px" }}
          >
            Sign out
          </button>
        </div>
      </header>
      <nav aria-label="Site content" style={{ background: "var(--paper)", borderBottom: "1px solid var(--rule)", padding: "8px 32px", display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)", marginRight: 6 }}>Home page</span>
        {SECTION_SCHEMAS.map((s) => (
          <span key={s.key}>{link(`/admin/content/${s.key}`, s.label)}</span>
        ))}
      </nav>
      <main className="admin-main">{children}</main>
    </div>
  );
}
