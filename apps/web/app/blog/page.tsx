import type { Metadata } from "next";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import PageHeader from "@/components/ui/PageHeader";
import BlogList from "@/components/ui/BlogList";
import { getAllPosts, getContent } from "@/lib/data";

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
  const { contact, images } = await getContent();

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav active="blog" contact={contact} />
      <main className="mx-auto max-w-[1184px] px-5 pb-20 pt-10 sm:pt-14">
        <PageHeader label="Blog" title={<>Notes from the <span className="sorot">field</span></>} sub="Short takes on AI, web development, and the tech industry." ilus={images.blogPage} />
        <BlogList posts={posts} />
      </main>
      <Footer />
    </div>
  );
}
