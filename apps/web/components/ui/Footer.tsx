import Link from "next/link";
import { getContent } from "@/lib/data";

export default async function Footer() {
  const { about, contact } = await getContent();
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-3 px-5 py-8 text-sm text-abu sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-192.png" alt="" width={24} height={24} className="size-6 rounded-md" />
          <span>
            © {new Date().getFullYear()} {about.name}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <Link className="hover:text-tinta" href="/projects">
            Work
          </Link>
          <Link className="hover:text-tinta" href="/blog">
            Blog
          </Link>
          <a className="hover:text-tinta" href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-tinta" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-tinta" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
