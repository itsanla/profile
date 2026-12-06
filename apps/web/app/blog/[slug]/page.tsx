import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import { PROFILE } from "@/lib/profile";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/data";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const url = `https://anla.harpanda.com/blog/${slug}`;
  const images = post.thumbnail
    ? [{ url: post.thumbnail, width: 1200, height: 630, alt: post.title }]
    : [{ url: "https://anla.harpanda.com/profile.webp", width: 1200, height: 630, alt: post.title }];
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: "Anla Harpanda", url: "https://anla.harpanda.com" }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      images,
      publishedTime: post.date,
      authors: ["Anla Harpanda"],
      tags: post.tags,
      siteName: "Anla Harpanda",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [images[0].url],
      creator: "@itsanla",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const html = marked.parse(post.content, { async: false }) as string;
  const wordCount = post.content.trim().split(/\s+/).length;
  const readMinutes = Math.max(1, Math.round(wordCount / 220));

  return (
    <>
      <SiteNav active="blog" />
      <main className="page page-narrow">
        <Link className="crumb" href="/blog">
          <Icon name="back" size={16} /> All articles
        </Link>
        <article>
          <header className="pagehead">
            <p className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {readMinutes} min read
              {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
            </p>
            <h1 className="pagehead-title">{post.title}</h1>
            <p className="pagehead-sub">{post.description}</p>
          </header>
          {post.thumbnail && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img className="cover" src={post.thumbnail} alt={post.title} />
          )}
          <div className="prose-body" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
        <div className="actions">
          <a className="btn btn-ember" href={`mailto:${PROFILE.email}`}>
            <Icon name="mail" size={16} /> Reply by email
          </a>
          <Link className="btn btn-line" href="/blog">
            More articles
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
