"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import EmailPill from "./EmailPill";
import { DEFAULT_CONTENT, type Contact } from "@/lib/content";
import { PIL } from "@/lib/ui";

interface Props {
  active?: "work" | "blog";
  /** halaman utama: navbar melayang di atas hero tanpa ruang pengganjal */
  overlay?: boolean;
  contact?: Contact;
}

// Navbar pil melayang: status di kiri, logo + menu di tengah, email di kanan.
// Begitu halaman digulir, pil kiri dan kanan mengecil sambil meluncur ke tengah dan masuk ke balik pil tengah;
// kembali ke puncak, keduanya keluar lagi.

const SECTIONS = [
  { href: "/#work", label: "Work", key: "work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#publications", label: "Publications" },
  { href: "/blog", label: "Blog", key: "blog" },
];

const AMBANG_GULIR = 24;

export default function SiteNav({ active, overlay = false, contact = DEFAULT_CONTENT.contact }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const kiriRef = useRef<HTMLDivElement>(null);
  const tengahRef = useRef<HTMLDivElement>(null);
  const kananRef = useRef<HTMLDivElement>(null);
  const [ringkas, setRingkas] = useState(false);

  // jarak tiap pil samping ke titik tengah pil tengah; offsetLeft tidak terpengaruh transform, jadi aman diukur
  // ulang kapan pun (juga saat sedang mengerucut)
  useLayoutEffect(() => {
    const ukur = () => {
      const nav = navRef.current;
      const t = tengahRef.current;
      if (!nav || !t) return;
      const pusat = t.offsetLeft + t.offsetWidth / 2;
      for (const [el, nama] of [
        [kiriRef.current, "--ke-tengah-kiri"],
        [kananRef.current, "--ke-tengah-kanan"],
      ] as const) {
        if (el) nav.style.setProperty(nama, `${Math.round(pusat - (el.offsetLeft + el.offsetWidth / 2))}px`);
      }
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const cek = () => setRingkas(window.scrollY > AMBANG_GULIR);
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          ref={navRef}
          aria-label="Main"
          data-ringkas={ringkas || undefined}
          className="relative mx-auto grid max-w-[1240px] grid-cols-[1fr_auto_1fr] items-center gap-2"
        >
          <div ref={kiriRef} inert={ringkas} className="pil-samping pil-kiri z-0 hidden justify-self-start lg:block">
            <span className={`${PIL} inline-flex h-11 items-center gap-2 px-4 text-[15px] font-medium text-tinta`}>
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#1a8f4c] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#1a8f4c]" />
              </span>
              {contact.status}
            </span>
          </div>

          <div
            ref={tengahRef}
            className={`${PIL} relative z-10 col-start-1 flex h-12 items-center gap-0.5 justify-self-start p-1 pr-2 lg:col-start-2 lg:justify-self-center`}
          >
            <Link href="/" aria-label="Anla Harpanda, home" className="mr-1 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon-192.png" alt="" width={40} height={40} className="size-10 rounded-full" />
            </Link>
            {SECTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                aria-current={s.key && s.key === active ? "page" : undefined}
                className={`pegas rounded-full px-2.5 py-1.5 text-[15px] font-semibold text-tinta hover:bg-krem aria-[current=page]:bg-merek-muda aria-[current=page]:text-merek-tua sm:px-3 ${
                  s.key ? "" : "hidden md:inline-block"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </div>

          <div ref={kananRef} inert={ringkas} className="pil-samping pil-kanan z-0 col-start-3 justify-self-end">
            <EmailPill
              email={contact.email}
              className={`${PIL} pegas inline-flex h-11 min-w-11 items-center justify-center gap-2 px-3 text-[15px] font-medium text-tinta hover:bg-krem sm:px-4`}
            />
          </div>
        </nav>
      </header>
      {!overlay && <div aria-hidden="true" className="h-[76px] sm:h-[84px]" />}
    </>
  );
}
