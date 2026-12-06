import Link from "next/link";
import type { Project } from "@/lib/types";

// Kartu karya ala kartu fitur Notion: label kecil, judul, teks abu, lalu tangkapan layar di kotak putih.
export default function ProjectCard({ project: p, detailed = false }: { project: Project; detailed?: boolean }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group pegas flex flex-col overflow-hidden rounded-2xl bg-[#f9f9f8] p-6 hover:bg-krem"
    >
      <div className="text-sm text-navy">
        {p.role} · {p.year}
      </div>
      <h3 className="mt-1 text-[22px] font-bold leading-7 tracking-tight group-hover:text-merek">{p.title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-abu">{detailed ? p.problem : p.tagline}</p>
      {detailed && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {p.stack.slice(0, 6).map((s) => (
            <li key={s} className="rounded-md bg-white px-2 py-1 text-xs font-medium text-navy ring-1 ring-black/10">
              {s}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 overflow-hidden rounded-xl bg-white ring-1 ring-black/10">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={`Screenshot of ${p.title}`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="aspect-[16/10] w-full bg-krem" />
        )}
      </div>
    </Link>
  );
}
