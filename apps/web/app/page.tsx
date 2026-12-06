import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import ProjectRow from "@/components/ui/ProjectRow";
import { getAllProjects } from "@/lib/data";
import {
  PROFILE,
  SKILLS,
  EXPERIENCE,
  PUBLICATIONS,
  RECOGNITION,
} from "@/lib/profile";

export default async function HomePage() {
  const all = await getAllProjects();
  const featured = all.filter((p) => p.featured);
  const work = (featured.length ? featured : all).slice(0, 4);

  return (
    <>
      <SiteNav />

      <main className="sheet">
        {/* SIAPA SAYA: menempel di kiri pada layar lebar */}
        <aside className="idcard" aria-labelledby="who">
          <div className="idcard-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pfp.webp" alt="Portrait of Anla Harpanda" width={112} height={112} />
          </div>
          <h1 id="who" className="idcard-name">
            {PROFILE.name}
          </h1>
          <p className="idcard-role">{PROFILE.role}</p>
          <p className="idcard-summary">{PROFILE.summary}</p>

          <ul className="idcard-meta">
            <li>
              <Icon name="pin" size={16} />
              {PROFILE.location}
            </li>
            <li>
              <Icon name="cap" size={16} />
              <span>
                {PROFILE.education.school}, {PROFILE.education.note}
              </span>
            </li>
          </ul>

          <div className="idcard-actions">
            <a className="btn btn-ember" href={`mailto:${PROFILE.email}`}>
              <Icon name="mail" size={16} />
              Email me
            </a>
            <a className="btn btn-line" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
              <Icon name="file" size={16} />
              CV
            </a>
            <a
              className="btn btn-line btn-icon"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Icon name="github" size={18} />
            </a>
            <a
              className="btn btn-line btn-icon"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" size={18} />
            </a>
          </div>

          <dl className="skills">
            {SKILLS.map((s) => (
              <div className="skills-row" key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="stream">
          {/* HASIL KERJA */}
          <section className="block" aria-labelledby="work">
            <div className="block-head">
              <h2 id="work" className="block-title">
                Selected work
              </h2>
              <Link className="more" href="/projects">
                All projects <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="prow-list">
              {work.map((p) => (
                <ProjectRow key={p.slug} project={p} />
              ))}
            </div>
          </section>

          {/* TIMELINE PENGALAMAN */}
          <section className="block" aria-labelledby="experience">
            <div className="block-head">
              <h2 id="experience" className="block-title">
                Experience
              </h2>
            </div>
            <ol className="rail">
              {EXPERIENCE.map((e) => (
                <li className={`rail-item${e.current ? " is-now" : ""}`} key={e.org + e.start}>
                  <span className="rail-dot" aria-hidden="true" />
                  <div className="rail-when">
                    <time>{e.start}</time> - <time>{e.end}</time>
                  </div>
                  <h3 className="rail-role">{e.role}</h3>
                  <p className="rail-org">
                    {e.org} · {e.place}
                  </p>
                  <ul className="rail-points">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="rail-item is-edu">
                <span className="rail-dot" aria-hidden="true" />
                <div className="rail-when">{PROFILE.education.period}</div>
                <h3 className="rail-role">{PROFILE.education.degree}</h3>
                <p className="rail-org">
                  {PROFILE.education.school} · {PROFILE.education.note}
                </p>
              </li>
            </ol>
          </section>

          {/* PUBLIKASI */}
          <section className="block" aria-labelledby="publications">
            <div className="block-head">
              <h2 id="publications" className="block-title">
                Publications
              </h2>
            </div>
            <ul className="pubs">
              {PUBLICATIONS.map((p) => (
                <li className="pub" key={p.url}>
                  <span className="pub-year">{p.year}</span>
                  <div>
                    <a className="pub-title" href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.title}
                      <Icon name="external" size={14} />
                    </a>
                    <p className="pub-authors">
                      {p.authors.map((a, i) => (
                        <span key={a}>
                          {i > 0 && ", "}
                          {a === PROFILE.name ? <strong>{a}</strong> : a}
                        </span>
                      ))}
                    </p>
                    <p className="pub-venue">
                      <em>{p.venue}</em>, {p.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* PENGHARGAAN & SERTIFIKASI */}
          <section className="block" aria-labelledby="recognition">
            <div className="block-head">
              <h2 id="recognition" className="block-title">
                Awards & certifications
              </h2>
            </div>
            <ul className="recog">
              {RECOGNITION.map((r) => (
                <li key={r.title}>
                  <span className="recog-title">{r.title}</span>
                  <span className="recog-by">
                    {r.by} · {r.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
