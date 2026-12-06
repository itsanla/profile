import Link from "next/link";
import type { Project } from "@/lib/types";

interface Props {
  project: Project;
  detailed?: boolean;
}

// Satu baris karya: gambar kecil di kiri, judul dan konteks di kanan.
// Dipakai di halaman utama (ringkas) dan /projects (dengan deskripsi masalah).
export default function ProjectRow({ project: p, detailed = false }: Props) {
  const stack = p.stack.slice(0, detailed ? 6 : 4);
  return (
    <Link href={`/projects/${p.slug}`} className="prow">
      <div className="prow-thumb">
        {p.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={p.image} alt="" loading="lazy" />
        ) : (
          <span className="prow-thumb-empty" style={{ background: p.visual?.bg }} />
        )}
      </div>
      <div className="prow-body">
        <div className="prow-head">
          <h3 className="prow-title">{p.title}</h3>
          <span className="prow-year">{p.year}</span>
        </div>
        <p className="prow-tagline">
          {p.role}
          {p.metrics?.performance ? ` · ${p.metrics.performance}` : ""}
        </p>
        {detailed && <p className="prow-desc">{p.problem}</p>}
        <ul className="chips" aria-label="Tech stack">
          {stack.map((s) => (
            <li className="chip" key={s}>
              {s}
            </li>
          ))}
          {p.stack.length > stack.length && (
            <li className="chip chip-quiet">+{p.stack.length - stack.length}</li>
          )}
        </ul>
      </div>
    </Link>
  );
}
