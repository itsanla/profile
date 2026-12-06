import { Hono } from "hono";
import { wajibTulis, bangunUlang } from "../lib/guard";
import type { Bindings } from "../lib/types";

// Konten halaman utama, satu baris JSON per section di tabel `content`.
// GET publik; PUT mengganti isi satu section utuh (Basic Auth), lalu situs dibangun ulang.
// Section Work memakai /api/projects.

type Cek = (v: unknown, jalur: string) => string | null;

const str: Cek = (v, j) => (typeof v === "string" ? null : `${j} must be a string`);
const bool: Cek = (v, j) => (typeof v === "boolean" ? null : `${j} must be true or false`);
const opsional =
  (cek: Cek): Cek =>
  (v, j) =>
    v === undefined ? null : cek(v, j);
const daftar =
  (cek: Cek): Cek =>
  (v, j) => {
    if (!Array.isArray(v)) return `${j} must be an array`;
    for (let i = 0; i < v.length; i++) {
      const e = cek(v[i], `${j}[${i}]`);
      if (e) return e;
    }
    return null;
  };
const objek =
  (bentuk: Record<string, Cek>): Cek =>
  (v, j) => {
    if (!v || typeof v !== "object" || Array.isArray(v)) return `${j} must be an object`;
    const o = v as Record<string, unknown>;
    for (const k of Object.keys(o)) if (!(k in bentuk)) return `${j}.${k} is not a known field`;
    for (const [k, cek] of Object.entries(bentuk)) {
      const e = cek(o[k], `${j}.${k}`);
      if (e) return e;
    }
    return null;
  };

export const SECTIONS: Record<string, Cek> = {
  hero: objek({ title: str, subtitle: str, cta: str }),
  highlights: daftar(objek({ value: str, label: str })),
  about: objek({
    eyebrow: str,
    heading: str,
    summary: str,
    name: str,
    role: str,
    location: str,
    skills: daftar(objek({ group: str, items: daftar(str) })),
    education: objek({ degree: str, school: str, period: str, note: str }),
  }),
  experience: objek({
    heading: str,
    intro: str,
    items: daftar(
      objek({ role: str, org: str, place: str, start: str, end: str, current: opsional(bool), points: daftar(str) }),
    ),
  }),
  publications: objek({
    heading: str,
    intro: str,
    items: daftar(objek({ title: str, authors: daftar(str), venue: str, detail: str, year: str, url: str })),
  }),
  recognition: objek({ heading: str, items: daftar(objek({ title: str, by: str, year: str })) }),
  contact: objek({
    heading: str,
    highlight: str,
    text: str,
    email: str,
    linkedin: str,
    github: str,
    cv: str,
    status: str,
  }),
  // URL gambar situs; string kosong = gambar disembunyikan (langit kembali ke gradien)
  images: objek({
    photo: str,
    sky: str,
    experience: str,
    publications: str,
    contact: str,
    projectsPage: str,
    blogPage: str,
  }),
};

const content = new Hono<{ Bindings: Bindings }>();

// GET /api/content — semua section
content.get("/", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT key, value, updated_at FROM content").all<{
    key: string;
    value: string;
    updated_at: string;
  }>();
  const data: Record<string, unknown> = {};
  for (const r of results) data[r.key] = JSON.parse(r.value);
  return c.json({ data, sections: Object.keys(SECTIONS) });
});

// GET /api/content/:section
content.get("/:section", async (c) => {
  const key = c.req.param("section");
  if (!(key in SECTIONS)) return c.json({ error: `Unknown section. Use one of: ${Object.keys(SECTIONS).join(", ")}` }, 404);
  const row = await c.env.DB.prepare("SELECT value, updated_at FROM content WHERE key = ?")
    .bind(key)
    .first<{ value: string; updated_at: string }>();
  if (!row) return c.json({ error: "Section has no content yet" }, 404);
  return c.json({ data: JSON.parse(row.value), updatedAt: row.updated_at });
});

// PUT /api/content/:section — ganti isi section (Basic Auth)
content.put("/:section", async (c) => {
  const tolak = await wajibTulis(c);
  if (tolak) return tolak;

  const key = c.req.param("section");
  const cek = SECTIONS[key];
  if (!cek) return c.json({ error: `Unknown section. Use one of: ${Object.keys(SECTIONS).join(", ")}` }, 404);

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Body must be valid JSON" }, 400);
  }
  const salah = cek(body, key);
  if (salah) return c.json({ error: salah }, 400);

  const now = new Date().toISOString();
  await c.env.DB.prepare(
    "INSERT INTO content (key, value, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET value = ?2, updated_at = ?3",
  )
    .bind(key, JSON.stringify(body), now)
    .run();
  bangunUlang(c);
  return c.json({ data: body, updatedAt: now });
});

export default content;
