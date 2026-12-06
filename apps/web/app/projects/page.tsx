import type { Metadata } from "next";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import ProjectList from "@/components/ui/ProjectList";
import { getAllProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies of projects across full-stack, backend, DevOps, and AI development.",
  alternates: { canonical: "https://anla.harpanda.com/projects" },
  openGraph: {
    type: "website",
    url: "https://anla.harpanda.com/projects",
    title: "Projects | Anla Harpanda",
    description:
      "Case studies of projects across full-stack, backend, DevOps, and AI development.",
    siteName: "Anla Harpanda",
    images: [{ url: "https://anla.harpanda.com/profile.webp", width: 1200, height: 630, alt: "Anla Harpanda Projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Anla Harpanda",
    description:
      "Case studies of projects across full-stack, backend, DevOps, and AI development.",
    images: ["https://anla.harpanda.com/profile.webp"],
    creator: "@itsanla",
  },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <>
      <SiteNav active="work" />
      <main className="page">
        <header className="pagehead">
          <h1 className="pagehead-title">Work</h1>
          <p className="pagehead-sub">
            {projects.length} case studies across full-stack, backend, DevOps, and AI, each with the
            problem it solved and what it changed.
          </p>
        </header>
        <ProjectList projects={projects} />
      </main>
      <Footer />
    </>
  );
}
