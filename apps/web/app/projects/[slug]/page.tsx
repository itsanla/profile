import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import { btn } from "@/lib/ui";
import { getAllProjects, getProjectBySlug, getContent } from "@/lib/data";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  const url = `https://anla.harpanda.com/projects/${slug}`;
  const imageUrl = project.image?.startsWith("http")
    ? project.image
    : `https://anla.harpanda.com${project.image}`;
  return {
    title: project.title,
    description: project.problem,
    keywords: project.stack,
    authors: [{ name: "Anla Harpanda", url: "https://anla.harpanda.com" }],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${project.title}: ${project.tagline}`,
      description: project.problem,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: project.title }],
      siteName: "Anla Harpanda",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title}: ${project.tagline}`,
      description: project.problem,
      images: [imageUrl],
      creator: "@itsanla",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const { contact } = await getContent();

  const facts = [
    { k: "Role", v: project.role },
    { k: "Year", v: String(project.year) },
    { k: "Duration", v: project.duration },
    { k: "Highlight", v: project.metrics?.performance },
  ].filter((f) => f.v);

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav active="work" contact={contact} />
      <main className="mx-auto max-w-[880px] px-5 pb-20 pt-8 sm:pt-12">
        <Link href="/projects" className="pegas inline-flex min-h-11 items-center gap-1.5 rounded-md text-[15px] font-medium text-abu hover:text-tinta">
          <Icon name="back" size={16} /> All projects
        </Link>
        <p className="mt-4 text-sm text-navy">{project.visual?.label || project.role}</p>
        <h1 className="mt-1 text-[36px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[52px]">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-abu sm:text-xl">{project.tagline}</p>

        {project.image && (
          <div className="mt-8 rounded-2xl bg-krem p-3 sm:p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.image} alt={`Screenshot of ${project.title}`} className="aspect-[16/9] w-full rounded-xl object-cover object-top ring-1 ring-black/10" />
          </div>
        )}

        <dl className="kartu mt-6 grid grid-cols-2 divide-black/10 sm:grid-cols-4 sm:divide-x">
          {facts.map((f) => (
            <div key={f.k} className="p-4 sm:p-5">
              <dt className="text-sm text-abu">{f.k}</dt>
              <dd className="mt-0.5 font-semibold">{f.v}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-12">
          <h2 className="text-[26px] font-bold tracking-tight">The problem</h2>
          <p className="mt-3 text-[17px] leading-8 text-navy">{project.problem}</p>
        </section>

        {project.impact.length > 0 && (
          <section className="mt-10">
            <h2 className="text-[26px] font-bold tracking-tight">What I built</h2>
            <ul className="mt-4 grid gap-3">
              {project.impact.map((line, i) => (
                <li key={i} className="kartu flex gap-3 p-4 text-[16px] leading-7 text-navy">
                  <span className="mt-2.5 size-2 shrink-0 rounded-full bg-oranye" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#f9f9f8] p-6">
            <h2 className="text-lg font-bold tracking-tight">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s} className="rounded-md bg-white px-2 py-1 text-sm font-medium text-navy ring-1 ring-black/10">{s}</li>
              ))}
            </ul>
          </div>
          {project.learnings.length > 0 && (
            <div className="rounded-2xl bg-[#f9f9f8] p-6">
              <h2 className="text-lg font-bold tracking-tight">What I learned</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.learnings.map((l) => (
                  <li key={l} className="rounded-md bg-merek-muda px-2 py-1 text-sm font-medium text-merek-tua">{l}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {(project.demoLink || project.githubLink) && (
          <div className="mt-10 flex flex-wrap gap-3 border-t border-black/10 pt-8">
            {project.demoLink && (
              <a className={btn("primary")} href={project.demoLink} target="_blank" rel="noopener noreferrer">
                Open live demo <Icon name="external" size={16} />
              </a>
            )}
            {project.githubLink && (
              <a className={btn("ghost")} href={project.githubLink} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={16} /> Source code
              </a>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
