import type { Metadata } from "next";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import PageHeader from "@/components/ui/PageHeader";
import ProjectList from "@/components/ui/ProjectList";
import { getAllProjects, getContent } from "@/lib/data";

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
  const { contact, images } = await getContent();

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav active="work" contact={contact} />
      <main className="mx-auto max-w-[1184px] px-5 pb-20 pt-10 sm:pt-14">
        <PageHeader label="Work" title={<>Every project, a problem <span className="sorot">solved</span></>} sub={`${projects.length} case studies across full-stack, backend, DevOps, and AI.`} ilus={images.projectsPage} />
        <ProjectList projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
