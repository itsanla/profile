import type { Metadata } from "next";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import BlogList from "@/components/ui/BlogList";
import { getAllPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on AI, web development, and the tech industry.",
  alternates: { canonical: "https://anla.harpanda.com/blog" },
  openGraph: {
    type: "website",
    url: "https://anla.harpanda.com/blog",
    title: "Blog | Anla Harpanda",
    description: "Thoughts on AI, web development, and the tech industry.",
    siteName: "Anla Harpanda",
    images: [{ url: "https://anla.harpanda.com/profile.webp", width: 1200, height: 630, alt: "Anla Harpanda Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Anla Harpanda",
    description: "Thoughts on AI, web development, and the tech industry.",
    images: ["https://anla.harpanda.com/profile.webp"],
    creator: "@itsanla",
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <SiteNav active="blog" />
      <main className="page">
        <header className="pagehead">
          <h1 className="pagehead-title">Blog</h1>
          <p className="pagehead-sub">Notes on AI, web development, and the tech industry.</p>
        </header>
        <BlogList posts={posts} />
      </main>
      <Footer />
    </>
  );
}
