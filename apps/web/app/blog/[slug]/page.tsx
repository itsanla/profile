import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Link from "next/link";
import SiteNav from "@/components/ui/SiteNav";
import Footer from "@/components/ui/Footer";
import Icon from "@/components/ui/Icon";
import { getContent } from "@/lib/data";
import { btn } from "@/lib/ui";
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
  const { contact } = await getContent();

  const html = marked.parse(post.content, { async: false }) as string;
  const wordCount = post.content.trim().split(/\s+/).length;
  const readMinutes = Math.max(1, Math.round(wordCount / 220));

  return (
    <div className="min-h-screen bg-white text-tinta">
      <SiteNav active="blog" contact={contact} />
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-8 sm:pt-12">
        <Link href="/blog" className="pegas inline-flex min-h-11 items-center gap-1.5 rounded-md text-[15px] font-medium text-abu hover:text-tinta">
          <Icon name="back" size={16} /> All articles
        </Link>
        <article>
          <p className="mt-4 text-sm text-abu">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readMinutes} min read
            {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
          </p>
          <h1 className="mt-2 text-[34px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[46px]">{post.title}</h1>
          <p className="mt-4 text-lg leading-7 text-abu sm:text-xl">{post.description}</p>
          {post.thumbnail && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={post.thumbnail} alt={post.title} className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover ring-1 ring-black/10" />
          )}
          <div className="prose-body mt-10" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-krem p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[17px] font-semibold">Thoughts on this article? I read every email.</p>
          <a className={btn("primary")} href={`mailto:${contact.email}`}>
            <Icon name="mail" size={16} /> Reply by email
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
