import { Hono } from "hono";
import { createSessionCookie, clearSessionCookie, getSession } from "../lib/auth";
import { loginAdmin } from "../lib/guard";
import type { Bindings } from "../lib/types";

const auth = new Hono<{ Bindings: Bindings }>();

// Login panel admin memakai API_USER/API_PASSWORD (secret Worker), sama dengan Basic Auth API.
auth.post("/login", async (c) => {
  const body = await c.req.json<{ username?: string; password?: string }>().catch(() => ({}) as { username?: string; password?: string });
  const username = (body.username || "").trim();
  const password = body.password || "";
  if (!username || !password) return c.json({ error: "Username and password required" }, 400);

  const tolak = await loginAdmin(c, username, password);
  if (tolak) return tolak;

  const cookie = await createSessionCookie(c.env.SESSION_SECRET, username);
  c.header("Set-Cookie", cookie);
  return c.json({ ok: true, user: { username } });
});

auth.post("/logout", (c) => {
  c.header("Set-Cookie", clearSessionCookie());
  return c.json({ ok: true });
});

auth.get("/me", async (c) => {
  const session = await getSession(c.req.raw, c.env.SESSION_SECRET);
  if (!session) return c.json({ error: "Unauthorized" }, 401);
  return c.json({ user: { username: session.u, exp: session.exp } });
});

export default auth;
