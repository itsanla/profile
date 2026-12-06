import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import Ilustrasi from "@/components/ui/Ilustrasi";
import ProjectCard from "@/components/ui/ProjectCard";
import Hero from "@/components/ui/Hero";
import { getAllProjects, getContent } from "@/lib/data";
import { btn } from "@/lib/ui";

// Ubin penghargaan berwarna solid ala deretan ubin Notion; warna hanya pembeda, teks lolos kontras.
const TILE = [
  "bg-merek text-white",
  "bg-navy text-white",
  "bg-[#1f7a77] text-white",
  "bg-kuning text-navy",
];

const H2 = "text-[36px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[54px]";

export default async function HomePage() {
  const all = await getAllProjects();
  const featured = all.filter((p) => p.featured);
  const work = (featured.length ? featured : all).slice(0, 4);
  const content = await getContent();
  const { highlights, about, experience, publications, recognition, contact, images } = content;

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav overlay contact={contact} />

      <main>
        <Hero projects={work} content={content} />

        {/* ANGKA SOROTAN */}
        <section className="border-b border-black/10">
          <ul className="mx-auto grid max-w-[1184px] grid-cols-2 px-5 sm:grid-cols-4">
            {highlights.map((h, i) => (
              <li
                key={h.label}
                className={`border-black/10 py-6 text-center sm:py-8 ${i % 2 ? "border-l border-black/10" : ""} ${i === 2 ? "sm:border-l" : ""} ${i < 2 ? "border-b border-black/10 sm:border-b-0" : ""}`}
              >
                <div className="font-[family-name:var(--font-display)] text-[30px] font-extrabold leading-none tracking-tight sm:text-[38px]">
                  {h.value}
                </div>
                <div className="mt-1.5 text-[15px] text-abu">{h.label}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* TENTANG */}
        <section id="about" className="mx-auto max-w-[1184px] scroll-mt-24 px-5 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p className="text-sm text-navy">{about.eyebrow}</p>
              <h2 className={`mt-1 ${H2}`}>{about.heading}</h2>
              <div className="mt-8 flex items-center gap-4">
                {images.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={images.photo} alt={`Portrait of ${about.name}`} width={72} height={72} className="size-[72px] rounded-2xl object-cover ring-1 ring-black/10" />
                )}
                <div className="text-[15px] leading-6">
                  <div className="font-bold">{about.name}</div>
                  <div className="text-abu">{about.role}</div>
                  <div className="text-abu">{about.location}</div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-lg leading-8 text-navy">{about.summary}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {about.skills.map((s) => (
                  <div key={s.group} className="kartu p-5">
                    <h3 className="text-sm font-semibold text-merek">{s.group}</h3>
                    <p className="mt-1.5 text-[15px] leading-6 text-navy">{s.items.join(", ")}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-[#f9f9f8] p-5 text-[15px] leading-6">
                <span className="mt-0.5 text-merek">
                  <Icon name="cap" size={18} />
                </span>
                <span>
                  <span className="font-semibold">{about.education.degree}</span>
                  <span className="text-abu">
                    {" "}
                    · {about.education.school} · {about.education.period} · {about.education.note}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* KARYA */}
        <section id="work" className="mx-auto max-w-[1184px] scroll-mt-24 px-5 pb-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-navy">Work</p>
              <h2 className={`mt-1 ${H2}`}>Selected projects.</h2>
            </div>
            <Link href="/projects" className={btn("ghost")}>
              All projects <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {work.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        {/* PENGALAMAN */}
        <section id="experience" className="scroll-mt-24 bg-krem px-5 py-20">
          <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-sm text-navy">Experience</p>
              <h2 className={`mt-1 ${H2}`}>{experience.heading}</h2>
              <p className="mt-4 max-w-md text-lg leading-7 text-abu">
                {experience.intro}
              </p>
              {images.experience && (
                <div className="mt-8 hidden rounded-2xl bg-white p-6 lg:block">
                  <Ilustrasi src={images.experience} blend={false} className="mx-auto h-48 w-auto" />
                </div>
              )}
            </div>
            <ol className="relative grid gap-4 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-black/15 sm:before:left-[19px]">
              {experience.items.map((e) => (
                <li key={e.org + e.start} className="relative grid grid-cols-[32px_1fr] gap-3 sm:grid-cols-[40px_1fr] sm:gap-4">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-6 grid size-[31px] place-items-center rounded-full border sm:size-[39px] ${
                      e.current ? "border-merek bg-merek text-white" : "border-black/15 bg-white text-abu"
                    }`}
                  >
                    <span className={`size-2 rounded-full ${e.current ? "bg-white" : "bg-oranye"}`} />
                  </span>
                  <article className="kartu p-5 shadow-kartu sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className={e.current ? "font-semibold text-merek" : "text-abu"}>
                        {e.start} - {e.end}
                      </span>
                      {e.current && (
                        <span className="rounded-full bg-merek-muda px-2 py-0.5 text-xs font-semibold text-merek-tua">Now</span>
                      )}
                    </div>
                    <h3 className="mt-1 text-lg font-bold tracking-tight">{e.role}</h3>
                    <p className="text-[15px] text-abu">
                      {e.org} · {e.place}
                    </p>
                    <ul className="mt-3 grid gap-1.5 text-[15px] leading-6 text-navy">
                      {e.points.map((pt) => (
                        <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-oranye">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PUBLIKASI */}
        <section id="publications" className="mx-auto max-w-[1184px] scroll-mt-24 px-5 py-20">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="text-sm text-navy">Research</p>
              <h2 className={`mt-1 ${H2}`}>{publications.heading}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-abu">
                {publications.intro}
              </p>
            </div>
            <Ilustrasi src={images.publications} className="hidden h-40 w-auto md:block" />
          </div>
          <ul className="kartu mt-10 divide-y divide-black/10">
            {publications.items.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group pegas grid gap-1 p-5 hover:bg-[#f9f9f8] sm:grid-cols-[72px_1fr_auto] sm:gap-5 sm:p-6"
                >
                  <span className="text-sm font-semibold text-merek">{p.year}</span>
                  <span>
                    <span className="block text-[17px] font-bold leading-6 tracking-tight group-hover:text-merek">{p.title}</span>
                    <span className="mt-1 block text-[15px] text-abu">
                      {p.authors.map((a, i) => (
                        <span key={a}>
                          {i > 0 && ", "}
                          {a === about.name ? <span className="font-semibold text-tinta">{a}</span> : a}
                        </span>
                      ))}
                    </span>
                    <span className="mt-0.5 block text-sm text-abu">
                      <em>{p.venue}</em>, {p.detail}
                    </span>
                  </span>
                  <span className="hidden self-center text-abu group-hover:text-merek sm:block">
                    <Icon name="external" size={18} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* PENGHARGAAN */}
        <section className="mx-auto max-w-[1184px] px-5 pb-20">
          <h2 className={H2}>{recognition.heading}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recognition.items.map((r, i) => (
              <article key={r.title} className={`flex min-h-44 flex-col justify-end rounded-2xl p-6 ${TILE[i % TILE.length]}`}>
                <p className="text-sm font-medium opacity-90">
                  {r.by} · {r.year}
                </p>
                <h3 className="mt-1 text-xl font-bold leading-snug tracking-tight">{r.title}</h3>
              </article>
            ))}
          </div>
        </section>

        {/* AJAKAN */}
        <section className="px-5 pb-20">
          <div className="mx-auto flex max-w-[1184px] flex-col items-center rounded-2xl bg-krem px-6 py-14 text-center">
            <Ilustrasi src={images.contact} alt="" className="h-40 w-auto" />
            <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              {contact.heading} <span className="sorot">{contact.highlight}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-abu">
              {contact.text}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${contact.email}`} className={btn("primary", "!text-base")}>
                <Icon name="mail" size={16} /> {contact.email}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={btn("ghost", "!text-base")}>
                <Icon name="linkedin" size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
