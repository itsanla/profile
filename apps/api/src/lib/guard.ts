import type { Context } from "hono";
import { getSession } from "./auth";
import type { Bindings } from "./types";

// Penjaga semua penulisan. Diterima salah satu:
// - header Authorization: Basic base64(API_USER:API_PASSWORD), untuk skrip dan klien API;
// - cookie sesi admin (panel /admin yang sudah ada).
// Sandi API pendek, jadi tebakan beruntun dibatasi: 5 kali gagal dari satu IP mengunci IP itu 15 menit.

const MAKS_GAGAL = 5;
const KUNCI_DETIK = 15 * 60;

type C = Context<{ Bindings: Bindings }>;

function samaAman(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let beda = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) beda |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return beda === 0;
}

function ipDari(c: C): string {
  return c.req.header("CF-Connecting-IP") || c.req.header("X-Forwarded-For")?.split(",")[0].trim() || "unknown";
}

async function terkunci(db: D1Database, ip: string): Promise<number> {
  const row = await db.prepare("SELECT until FROM auth_failures WHERE ip = ?").bind(ip).first<{ until: number }>();
  const sisa = (row?.until ?? 0) - Math.floor(Date.now() / 1000);
  return sisa > 0 ? sisa : 0;
}

async function catatGagal(db: D1Database, ip: string) {
  const now = Math.floor(Date.now() / 1000);
  await db
    .prepare(
      `INSERT INTO auth_failures (ip, count, until, updated_at) VALUES (?1, 1, 0, ?2)
       ON CONFLICT(ip) DO UPDATE SET
         count = CASE WHEN auth_failures.updated_at < ?2 - ?3 THEN 1 ELSE auth_failures.count + 1 END,
         until = CASE WHEN (CASE WHEN auth_failures.updated_at < ?2 - ?3 THEN 1 ELSE auth_failures.count + 1 END) >= ?4
                      THEN ?2 + ?3 ELSE auth_failures.until END,
         updated_at = ?2`,
    )
    .bind(ip, now, KUNCI_DETIK, MAKS_GAGAL)
    .run();
}

/** Bandingkan dengan API_USER/API_PASSWORD; gagal dicatat (penguncian), berhasil menghapus catatan IP itu. */
async function cocok(c: C, ip: string, user: string, pass: string): Promise<boolean> {
  const ok = !!c.env.API_USER && !!c.env.API_PASSWORD && samaAman(user, c.env.API_USER) && samaAman(pass, c.env.API_PASSWORD);
  if (ok) await c.env.DB.prepare("DELETE FROM auth_failures WHERE ip = ?").bind(ip).run();
  else await catatGagal(c.env.DB, ip);
  return ok;
}

/** Login panel admin: kredensial sama dengan Basic Auth API, dengan penguncian yang sama. */
export async function loginAdmin(c: C, user: string, pass: string): Promise<Response | null> {
  const ip = ipDari(c);
  const sisa = await terkunci(c.env.DB, ip);
  if (sisa > 0) {
    c.header("Retry-After", String(sisa));
    return c.json({ error: `Too many failed attempts. Try again in ${Math.ceil(sisa / 60)} minutes.` }, 429);
  }
  if (await cocok(c, ip, user, pass)) return null;
  return c.json({ error: "Wrong username or password." }, 401);
}

/** null = boleh lanjut; Response = tolak dengan respons itu. */
export async function wajibTulis(c: C): Promise<Response | null> {
  const ip = ipDari(c);
  const sisa = await terkunci(c.env.DB, ip);
  if (sisa > 0) {
    c.header("Retry-After", String(sisa));
    return c.json({ error: `Too many failed attempts. Try again in ${Math.ceil(sisa / 60)} minutes.` }, 429);
  }

  const auth = c.req.header("Authorization") || "";
  if (auth.startsWith("Basic ")) {
    let user = "";
    let pass = "";
    try {
      const raw = atob(auth.slice(6).trim());
      const i = raw.indexOf(":");
      user = raw.slice(0, i);
      pass = raw.slice(i + 1);
    } catch {
      /* header rusak dihitung gagal */
    }
    if (await cocok(c, ip, user, pass)) return null;
    c.header("WWW-Authenticate", 'Basic realm="anla-api"');
    return c.json({ error: "Invalid credentials" }, 401);
  }

  if (await getSession(c.req.raw, c.env.SESSION_SECRET)) return null;
  c.header("WWW-Authenticate", 'Basic realm="anla-api"');
  return c.json({ error: "Unauthorized" }, 401);
}

/** Minta Cloudflare Pages membangun ulang situs (konten statis) setelah data berubah. */
export function bangunUlang(c: C) {
  const hook = c.env.DEPLOY_HOOK_URL;
  if (!hook) return;
  c.executionCtx.waitUntil(fetch(hook, { method: "POST" }).catch(() => undefined));
}
