import Link from "next/link";
import { PROFILE } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-3 px-5 py-8 text-sm text-abu sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-192.png" alt="" width={24} height={24} className="size-6 rounded-md" />
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <Link className="hover:text-tinta" href="/projects">
            Work
          </Link>
          <Link className="hover:text-tinta" href="/blog">
            Blog
          </Link>
          <a className="hover:text-tinta" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-tinta" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-tinta" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
