"use client";
import { useRef, useState } from "react";
import { apiUrl } from "@/lib/api-client";

// Isian gambar: pratinjau, unggah ke R2 lewat /api/upload (sesi admin), atau tempel URL/path sendiri.
// Hapus = string kosong; halaman publik lalu menyembunyikan gambar itu.
export default function ImageInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const berkas = useRef<HTMLInputElement>(null);
  const [mengunggah, setMengunggah] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);

  const unggah = async (f: File) => {
    setGalat(null);
    setMengunggah(true);
    try {
      const fd = new FormData();
      fd.append("file", f);
      const r = await fetch(apiUrl("/api/upload"), { method: "POST", body: fd, credentials: "include" });
      const d = (await r.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!r.ok || !d?.url) throw new Error(d?.error || `Upload failed (${r.status})`);
      onChange(d.url);
    } catch (e) {
      setGalat(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setMengunggah(false);
      if (berkas.current) berkas.current.value = "";
    }
  };

  return (
    <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
      <div
        style={{
          width: 120,
          height: 84,
          flexShrink: 0,
          borderRadius: 10,
          border: "1px solid var(--rule)",
          background: "var(--mist)",
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          fontSize: 12,
          color: "var(--muted)",
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        ) : (
          "No image"
        )}
      </div>
      <div style={{ flex: 1, minWidth: 220, display: "grid", gap: 8 }}>
        <input
          id={id}
          className="admin-input"
          placeholder="https://… or /file.webp"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className="admin-btn secondary"
            style={{ padding: "6px 14px", fontSize: 13 }}
            disabled={mengunggah}
            onClick={() => berkas.current?.click()}
          >
            {mengunggah ? "Uploading…" : value ? "Replace image" : "Upload image"}
          </button>
          {value && (
            <button
              type="button"
              className="admin-btn danger"
              style={{ padding: "6px 14px", fontSize: 13 }}
              disabled={mengunggah}
              onClick={() => onChange("")}
            >
              Remove
            </button>
          )}
          <input
            ref={berkas}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) unggah(f);
            }}
          />
        </div>
        {galat && (
          <div className="admin-help" role="alert" style={{ color: "#b42318" }}>
            {galat}
          </div>
        )}
      </div>
    </div>
  );
}
