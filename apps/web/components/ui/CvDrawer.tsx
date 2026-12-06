"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

// Drawer CV: pola drawer AlurSekolah (components/web/drawer.tsx) yang diringkas. <dialog> + showModal() sehingga
// fokus terjebak di dalam dan Esc menutup; panel meluncur dari kanan 420 ms, keluar 240 ms sebelum close();
// rel tombol bulat di kiri panel (layar lebar), klik latar menutup.

type Fase = "tutup" | "buka" | "keluar";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CvDrawer({
  className,
  children,
  cv,
  name,
}: {
  className: string;
  children: ReactNode;
  cv: string;
  name: string;
}) {
  const [buka, setBuka] = useState(false);
  const [fase, setFase] = useState<Fase>("tutup");
  const ref = useRef<HTMLDialogElement>(null);
  const pemicu = useRef<HTMLButtonElement>(null);
  const tekanDiLatar = useRef(false);
  const pernahBuka = useRef(false);

  // PDF baru dipasang setelah panel berhenti bergerak: penampil PDF yang dimuat di tengah animasi membuatnya tersendat
  const [pdfSiap, setPdfSiap] = useState(false);

  if (buka && fase !== "buka") setFase("buka");
  if (!buka && fase === "buka") setFase("keluar");
  if (fase === "tutup" && pdfSiap) setPdfSiap(false);

  useLayoutEffect(() => {
    const d = ref.current;
    if (!d) return;
    const html = document.documentElement;
    if (fase === "buka") {
      // Penyebab panel melompat: showModal() memfokuskan tombol pertama di panel yang masih di luar tepi kanan,
      // lalu browser menggulir <dialog> supaya tombol itu terlihat. Fokus diarahkan ke <dialog> sendiri (tidak ikut
      // bergeser), dan selama terbuka <dialog> maupun halaman tidak boleh bergulir.
      pernahBuka.current = true;
      d.setAttribute("autofocus", "");
      d.tabIndex = -1;
      const gulirAwal = { x: window.scrollX, y: window.scrollY };
      const batang = window.innerWidth - html.clientWidth;
      if (!d.open) d.showModal();
      d.focus({ preventScroll: true });
      html.style.overflow = "hidden";
      if (batang > 0) html.style.paddingRight = `${batang}px`;
      const jaga = () => {
        if (d.scrollLeft || d.scrollTop) d.scrollTo(0, 0);
        if (window.scrollX !== gulirAwal.x || window.scrollY !== gulirAwal.y) window.scrollTo(gulirAwal.x, gulirAwal.y);
      };
      jaga();
      d.addEventListener("scroll", jaga);
      window.addEventListener("scroll", jaga);
      const t = window.setTimeout(() => setPdfSiap(true), reduced() ? 0 : 440);
      return () => {
        window.clearTimeout(t);
        d.removeEventListener("scroll", jaga);
        window.removeEventListener("scroll", jaga);
      };
    }
    if (fase === "keluar") {
      const selesai = () => setFase((f) => (f === "keluar" ? "tutup" : f));
      if (reduced()) return selesai();
      const t = window.setTimeout(selesai, 260);
      return () => window.clearTimeout(t);
    }
    // fase "tutup" juga terjadi saat komponen pertama dipasang: jangan rebut fokus (dan gulir) halaman
    if (!pernahBuka.current) return;
    pernahBuka.current = false;
    if (d.open) d.close();
    html.style.overflow = "";
    html.style.paddingRight = "";
    pemicu.current?.focus({ preventScroll: true });
  }, [fase]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
      document.documentElement.style.paddingRight = "";
    },
    [],
  );

  const tutup = () => setBuka(false);
  const pdf = cv;
  const tampil = fase !== "tutup";
  const tombolKepala = "grid size-9 shrink-0 place-items-center rounded-lg text-navy transition-colors hover:bg-krem";

  return (
    <>
      <button ref={pemicu} type="button" className={className} onClick={() => setBuka(true)} aria-haspopup="dialog">
        {children}
      </button>

      <dialog
        ref={ref}
        data-fase={fase}
        aria-labelledby="cv-judul"
        onCancel={(e) => {
          e.preventDefault();
          tutup();
        }}
        onClose={() => buka && setBuka(false)}
        onPointerDown={(e) => (tekanDiLatar.current = e.target === e.currentTarget)}
        onClick={(e) => {
          if (e.target === e.currentTarget && tekanDiLatar.current) tutup();
        }}
        className="drawer fixed inset-0 m-0 text-left h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-navy outline-none backdrop:bg-navy/40 backdrop:backdrop-blur-[2px] sm:p-2"
      >
        {tampil && (
          <div className="drawer-geser pointer-events-none ml-auto flex h-full w-full items-start sm:w-fit sm:max-w-full">
            <div className="pointer-events-auto mr-2.5 mt-1 hidden shrink-0 flex-col gap-2 sm:flex" role="group" aria-label="Panel controls">
              <button
                type="button"
                aria-label="Close"
                aria-keyshortcuts="Escape"
                onClick={tutup}
                className="group relative grid size-10 place-items-center rounded-full border border-garis bg-white text-navy shadow-[0_4px_12px_-2px_rgba(25,25,24,0.28)] transition-colors hover:bg-krem"
              >
                <Icon name="close" size={18} />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-md bg-navy px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Close
                  <kbd className="rounded bg-white/15 px-1.5 py-px font-sans text-[11px] font-semibold">Esc</kbd>
                </span>
              </button>
            </div>

            <div className="pointer-events-auto flex h-full w-full min-w-0 flex-col overflow-hidden bg-white shadow-[0_24px_48px_-12px_rgba(25,25,24,0.32)] sm:w-[min(880px,calc(100vw-4.625rem))] sm:rounded-2xl sm:border sm:border-garis">
              <header className="flex shrink-0 items-start gap-3 border-b border-garis px-5 py-4 sm:px-6">
                <div className="min-w-0 flex-1 pt-0.5">
                  <h2 id="cv-judul" className="text-[17px] font-bold leading-snug text-tinta">
                    Curriculum vitae
                  </h2>
                  <p className="mt-0.5 text-sm text-abu">{name} · PDF</p>
                </div>
                <div className="-mr-2 -mt-1 flex shrink-0 items-center gap-0.5">
                  <a href={pdf} target="_blank" rel="noopener noreferrer" aria-label="Open in new tab" title="Open in new tab" className={tombolKepala}>
                    <Icon name="external" size={17} />
                  </a>
                  <a href={pdf} download={`CV-${name.replace(/\s+/g, "-")}.pdf`} aria-label="Download PDF" title="Download PDF" className={tombolKepala}>
                    <Icon name="download" size={17} />
                  </a>
                  <button type="button" aria-label="Close" onClick={tutup} className={`${tombolKepala} sm:hidden`}>
                    <Icon name="close" size={20} />
                  </button>
                </div>
              </header>

              <div className="min-h-0 flex-1 bg-krem" aria-busy={!pdfSiap}>
                {pdfSiap ? (
                  <object data={`${pdf}#navpanes=0&view=FitH`} type="application/pdf" aria-label={`CV of ${name}`} className="size-full">
                    {/* perangkat tanpa penampil PDF bawaan (kebanyakan HP Android) */}
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                      <p className="max-w-xs text-[15px] text-abu">This device cannot preview PDF files inline. Open or download the CV instead.</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        <a href={pdf} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-merek px-4 text-[15px] font-medium text-white hover:bg-merek-tua">
                          <Icon name="external" size={16} /> Open CV
                        </a>
                        <a href={pdf} download={`CV-${name.replace(/\s+/g, "-")}.pdf`} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-black/10 bg-white px-4 text-[15px] font-medium hover:bg-krem">
                          <Icon name="download" size={16} /> Download
                        </a>
                      </div>
                    </div>
                  </object>
                ) : null}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
