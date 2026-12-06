import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import Ilustrasi from "@/components/ui/Ilustrasi";
import ProjectCard from "@/components/ui/ProjectCard";
import CvDrawer from "@/components/ui/CvDrawer";
import { getAllProjects } from "@/lib/data";
import { btn } from "@/lib/ui";
import { PROFILE, SKILLS, EXPERIENCE, PUBLICATIONS, RECOGNITION, HIGHLIGHTS } from "@/lib/profile";

// Ubin penghargaan berwarna solid ala deretan ubin Notion; warna hanya pembeda, teks lolos kontras.
const TILE = [
  "bg-merek text-white",
  "bg-navy text-white",
  "bg-[#1f7a77] text-white",
  "bg-kuning text-navy",
];

const H2 = "text-[36px] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[54px]";

export default async function HomePage() {
  const all = await getAllProjects();
  const featured = all.filter((p) => p.featured);
  const work = (featured.length ? featured : all).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav />

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-[1184px] px-5 pb-10 pt-12 text-center sm:pt-20">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 py-1 pl-1 pr-3.5 text-sm text-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pfp.webp" alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
            {PROFILE.now}
          </div>
          <h1 className="mx-auto mt-6 max-w-5xl text-[44px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[72px] lg:text-[84px]">
            I build web apps and automate business <span className="sorot">workflows</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-navy sm:text-xl sm:leading-8">
            {PROFILE.lead}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CvDrawer className={btn("primary", "!text-base")}>
              See my CV <Icon name="arrow" size={16} />
            </CvDrawer>
            <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className={btn("soft", "!text-base")}>
              <Icon name="file" size={16} /> Download CV
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={btn("ghost", "!w-11 !px-0")} aria-label="GitHub">
              <Icon name="github" size={18} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={btn("ghost", "!w-11 !px-0")} aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
          </div>
          <div className="mt-14 rounded-2xl bg-krem px-4 pb-6 pt-8 sm:px-10 sm:pt-10">
            <Ilustrasi
              nama="hero"
              alt="A developer with a laptop and a workflow diagram floating above"
              className="mx-auto h-56 w-auto sm:h-80"
            />
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] font-semibold text-abu sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10">
              {HIGHLIGHTS.map((h) => (
                <li key={h.label}>
                  <span className="text-tinta">{h.value}</span> {h.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* TENTANG */}
        <section id="about" className="mx-auto max-w-[1184px] scroll-mt-20 px-5 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p className="text-sm text-navy">About</p>
              <h2 className={`mt-1 ${H2}`}>Engineer first, designer by habit.</h2>
              <div className="mt-8 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pfp.webp" alt="Portrait of Anla Harpanda" width={72} height={72} className="size-[72px] rounded-2xl object-cover ring-1 ring-black/10" />
                <div className="text-[15px] leading-6">
                  <div className="font-bold">{PROFILE.name}</div>
                  <div className="text-abu">{PROFILE.role}</div>
                  <div className="text-abu">{PROFILE.location}</div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-lg leading-8 text-navy">{PROFILE.summary}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {SKILLS.map((s) => (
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
                  <span className="font-semibold">{PROFILE.education.degree}</span>
                  <span className="text-abu">
                    {" "}
                    · {PROFILE.education.school} · {PROFILE.education.period} · {PROFILE.education.note}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* KARYA */}
        <section id="work" className="mx-auto max-w-[1184px] scroll-mt-20 px-5 pb-20">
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
        <section id="experience" className="scroll-mt-16 bg-krem px-5 py-20">
          <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-sm text-navy">Experience</p>
              <h2 className={`mt-1 ${H2}`}>Where I have worked.</h2>
              <p className="mt-4 max-w-md text-lg leading-7 text-abu">
                From freelance illustration to government platforms and enterprise workflow automation.
              </p>
              <div className="mt-8 hidden rounded-2xl bg-white p-6 lg:block">
                <Ilustrasi nama="pengalaman" blend={false} className="mx-auto h-48 w-auto" />
              </div>
            </div>
            <ol className="relative grid gap-4 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-black/15 sm:before:left-[19px]">
              {EXPERIENCE.map((e) => (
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
        <section id="publications" className="mx-auto max-w-[1184px] scroll-mt-20 px-5 py-20">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="text-sm text-navy">Research</p>
              <h2 className={`mt-1 ${H2}`}>Publications.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-abu">
                Peer-reviewed papers on cloud architecture, machine learning, and LLMs in business systems.
              </p>
            </div>
            <Ilustrasi nama="publikasi" className="hidden h-40 w-auto md:block" />
          </div>
          <ul className="kartu mt-10 divide-y divide-black/10">
            {PUBLICATIONS.map((p) => (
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
                          {a === PROFILE.name ? <span className="font-semibold text-tinta">{a}</span> : a}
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
          <h2 className={H2}>Awards & certifications.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RECOGNITION.map((r, i) => (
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
            <Ilustrasi nama="kontak" alt="" className="h-40 w-auto" />
            <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              Let&apos;s build something <span className="sorot">useful</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-abu">
              Open to full-time roles, freelance projects, and research collaborations.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${PROFILE.email}`} className={btn("primary", "!text-base")}>
                <Icon name="mail" size={16} /> {PROFILE.email}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={btn("ghost", "!text-base")}>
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
