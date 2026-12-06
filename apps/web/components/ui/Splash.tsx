"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SPLASH_SVG } from "./splash-logo";

// Aturan tampil:
// - halaman yang baru pertama kali dibuka dalam sesi ini: satu putaran penuh (1,6 detik);
// - halaman yang sudah pernah dibuka: tidak tampil, kecuali pemuatannya lambat (> 350 ms).
// Kelas awal (ld-first / ld-wait) dipasang oleh SPLASH_BOOT di <head> sebelum halaman tergambar.

const CYCLE_MS = 1600;
const SLOW_MS = 350;
const KEY = "ld:";

export const SPLASH_BOOT = `(function(){var d=document.documentElement;window.__ldT=performance.now();try{var p=location.pathname.replace(/\\/$/,"")||"/";if(!sessionStorage.getItem("${KEY}"+p)){sessionStorage.setItem("${KEY}"+p,"1");d.classList.add("ld-first")}else d.classList.add("ld-wait")}catch(e){d.classList.add("ld-wait")}})()`;

function norm(path: string) {
  return path.replace(/\/$/, "") || "/";
}

function seen(path: string) {
  try {
    return sessionStorage.getItem(KEY + norm(path)) === "1";
  } catch {
    return true;
  }
}

function markSeen(path: string) {
  try {
    sessionStorage.setItem(KEY + norm(path), "1");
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
    const isOn = el?.classList.contains("is-on");
    const wasSeen = seen(pathname);
    markSeen(pathname);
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
