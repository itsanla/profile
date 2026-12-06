"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { schemaFor, type Field } from "@/lib/admin-schema";
import { Fields, ListEditor } from "./FieldInput";

type Obj = Record<string, unknown>;

// Bersihkan sebelum dikirim: baris kosong di isian "satu per baris" dibuang dan teks dirapikan.
function bersihkan(fields: Field[], v: Obj): Obj {
  const o: Obj = { ...v };
  for (const f of fields) {
    const x = v[f.key];
    if (f.type === "lines") o[f.key] = ((x as string[]) ?? []).map((s) => s.trim()).filter(Boolean);
    else if (f.type === "group") o[f.key] = bersihkan(f.fields, (x as Obj) ?? {});
    else if (f.type === "list") o[f.key] = ((x as Obj[]) ?? []).map((it) => bersihkan(f.fields, it));
    else if (f.type === "bool") o[f.key] = !!x;
    else o[f.key] = typeof x === "string" ? x.trim() : "";
  }
  return o;
}

export default function SectionEditor({ section }: { section: string }) {
  const schema = schemaFor(section)!;
  const [value, setValue] = useState<unknown>(null);
  const [awal, setAwal] = useState("");
  const [status, setStatus] = useState<{ tipe: "ok" | "error"; pesan: string } | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [gagalMuat, setGagalMuat] = useState<string | null>(null);

  const muat = () => {
    setGagalMuat(null);
    api<{ data: unknown }>(`/api/content/${section}`)
      .then((r) => {
        setValue(r.data);
        setAwal(JSON.stringify(r.data));
      })
      .catch((e) => setGagalMuat(e instanceof Error ? e.message : "Could not load this section."));
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(muat, [section]);

  const berubah = value !== null && JSON.stringify(value) !== awal;
  useEffect(() => {
    if (!berubah) return;
    const tahan = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", tahan);
    return () => window.removeEventListener("beforeunload", tahan);
  }, [berubah]);

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setMenyimpan(true);
    setStatus(null);
    const kirim = schema.root
      ? ((value as Obj[]) ?? []).map((it) => bersihkan(schema.root!.fields, it))
      : bersihkan(schema.fields!, value as Obj);
    try {
      const r = await api<{ data: unknown }>(`/api/content/${section}`, { method: "PUT", body: JSON.stringify(kirim) });
      setValue(r.data);
      setAwal(JSON.stringify(r.data));
      setStatus({ tipe: "ok", pesan: "Saved. The public site rebuilds in about a minute." });
    } catch (err) {
      setStatus({ tipe: "error", pesan: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setMenyimpan(false);
    }
  };

  return (
    <form onSubmit={simpan}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
        <div>
          <h1 className="font-serif-display" style={{ fontSize: 28, letterSpacing: -0.6 }}>
            {schema.label}
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>{schema.description}</p>
        </div>
        <button type="submit" className="admin-btn" disabled={!berubah || menyimpan}>
          {menyimpan ? "Saving…" : berubah ? "Save changes" : "Saved"}
        </button>
      </div>

      {status && (
        <div className={`admin-flash ${status.tipe === "ok" ? "success" : "error"}`} role={status.tipe === "ok" ? "status" : "alert"}>
          {status.pesan}
        </div>
      )}

      {gagalMuat ? (
        <div className="admin-flash error" role="alert">
          {gagalMuat}{" "}
          <button type="button" className="admin-btn secondary" style={{ marginLeft: 8, padding: "4px 12px" }} onClick={muat}>
            Try again
          </button>
        </div>
      ) : value === null ? (
        <div className="admin-card" aria-busy="true" style={{ color: "var(--muted)", fontSize: 14 }}>
          Loading…
        </div>
      ) : (
        <div className="admin-card">
          {schema.root ? (
            <ListEditor
              items={(value as Obj[]) ?? []}
              fields={schema.root.fields}
              itemName={schema.root.item}
              titleKey={schema.root.title}
              onChange={setValue}
            />
          ) : (
            <Fields fields={schema.fields!} value={value as Obj} onChange={setValue} />
          )}
        </div>
      )}
    </form>
  );
}
