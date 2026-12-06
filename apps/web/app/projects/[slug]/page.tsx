import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import { getAllProjects, getProjectBySlug } from "@/lib/data";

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

  const facts = [
    { k: "Role", v: project.role },
    { k: "Year", v: String(project.year) },
    { k: "Duration", v: project.duration },
    { k: "Highlight", v: project.metrics?.performance },
  ].filter((f) => f.v);

  return (
    <>
      <SiteNav active="work" />
      <main className="page page-narrow">
        <Link className="crumb" href="/projects">
          <Icon name="back" size={16} /> All projects
        </Link>
        <header className="pagehead">
          <h1 className="pagehead-title">{project.title}</h1>
          <p className="pagehead-sub">{project.tagline}</p>
        </header>

        {project.image && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img className="cover" src={project.image} alt={project.title} />
        )}

        <dl className="facts">
          {facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>

        <section className="detail">
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </section>

        {project.impact.length > 0 && (
          <section className="detail">
            <h2>What I built</h2>
            <ul>
              {project.impact.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="detail">
          <h2>Stack</h2>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </section>

        {project.learnings.length > 0 && (
          <section className="detail">
            <h2>What I learned</h2>
            <ul className="chips">
              {project.learnings.map((l) => (
                <li key={l} className="chip chip-quiet">
                  {l}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="actions">
          {project.demoLink && (
            <a className="btn btn-ember" href={project.demoLink} target="_blank" rel="noopener noreferrer">
              Open live demo <Icon name="external" size={16} />
            </a>
          )}
          {project.githubLink && (
            <a className="btn btn-line" href={project.githubLink} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={16} /> Source code
            </a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
