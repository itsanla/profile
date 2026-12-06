"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SPLASH_SVG } from "./splash-logo";

// Aturan tampil:
// - halaman yang belum dibuka dalam 30 menit terakhir: satu putaran penuh (1,6 detik), lalu dicatat waktunya;
// - halaman yang dibuka kurang dari 30 menit lalu: tidak tampil, kecuali pemuatannya lambat (> 350 ms).
// Catatan waktu disimpan per halaman di localStorage, jadi bertahan walau tab ditutup.
// Kelas awal (ld-first / ld-wait) dipasang oleh SPLASH_BOOT di <head> sebelum halaman tergambar.

const CYCLE_MS = 1600;
const SLOW_MS = 350;
const KEY = "ld:";
const TTL_MS = 30 * 60 * 1000;

export const SPLASH_BOOT = `(function(){var d=document.documentElement;window.__ldT=performance.now();if(/^\\/(admin|login)(\\/|$)/.test(location.pathname))return;try{var p=location.pathname.replace(/\\/$/,"")||"/",k="${KEY}"+p,n=Date.now(),v=+localStorage.getItem(k);if(!v||n-v>${TTL_MS}){localStorage.setItem(k,n);d.classList.add("ld-first")}else d.classList.add("ld-wait")}catch(e){d.classList.add("ld-wait")}})()`;

// Panel admin (dan /login yang mengalihkan ke sana) tidak memakai animasi logo.
const ADMIN = /^\/(admin|login)(\/|$)/;

function norm(path: string) {
  return path.replace(/\/$/, "") || "/";
}

function seen(path: string) {
  try {
    const v = Number(localStorage.getItem(KEY + norm(path)));
    return v > 0 && Date.now() - v <= TTL_MS;
  } catch {
    return true;
  }
}

function markSeen(path: string) {
  try {
    localStorage.setItem(KEY + norm(path), String(Date.now()));
  } catch {}
}

export default function Splash() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const state = useRef({ shownAt: 0, cycle: false, slowTimer: 0, hideTimer: 0, first: true });

  const show = (cycle: boolean) => {
    const el = ref.current;
    if (!el) return;
    window.clearTimeout(state.current.hideTimer);
    state.current.shownAt = performance.now();
    state.current.cycle = cycle;
    el.classList.remove("is-out");
    el.classList.add("is-on");
  };

  const hide = (after = 0) => {
    const el = ref.current;
    if (!el) return;
    window.clearTimeout(state.current.hideTimer);
    state.current.hideTimer = window.setTimeout(() => {
      el.classList.add("is-out");
      window.setTimeout(() => {
        document.documentElement.classList.remove("ld-first", "ld-wait");
        el.classList.remove("is-on", "is-out");
      }, 250);
    }, after);
  };

  // Pemuatan awal halaman.
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("ld-first")) {
      hide();
      return;
    }
    const start = (window as unknown as { __ldT?: number }).__ldT ?? 0;
    const finish = () => hide(Math.max(0, CYCLE_MS - (performance.now() - start)));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Klik tautan internal: halaman baru langsung satu putaran, halaman lama hanya kalau lambat.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || norm(url.pathname) === norm(location.pathname)) return;
      if (ADMIN.test(url.pathname)) return;
      if (!seen(url.pathname)) {
        show(true);
      } else {
        window.clearTimeout(state.current.slowTimer);
        state.current.slowTimer = window.setTimeout(() => show(false), SLOW_MS);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Rute selesai berganti.
  useEffect(() => {
    if (state.current.first) {
      state.current.first = false;
      return;
    }
    window.clearTimeout(state.current.slowTimer);
    const el = ref.current;
    if (ADMIN.test(pathname)) {
      if (el?.classList.contains("is-on")) hide();
      return;
    }
    const isOn = el?.classList.contains("is-on");
    const wasSeen = seen(pathname);
    // catat hanya saat animasi tampil, supaya kunjungan ulang tidak memperpanjang jeda 30 menit
    if (!wasSeen) markSeen(pathname);
    if (isOn && state.current.cycle) {
      hide(Math.max(0, CYCLE_MS - (performance.now() - state.current.shownAt)));
    } else if (isOn) {
      hide();
    } else if (!wasSeen) {
      // Navigasi tanpa klik tautan (tombol kembali, router.push) ke halaman baru.
      show(true);
      hide(CYCLE_MS);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      id="splash"
      ref={ref}
      role="status"
      aria-label="Loading"
      dangerouslySetInnerHTML={{ __html: SPLASH_SVG }}
    />
  );
}
