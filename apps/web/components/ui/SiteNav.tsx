import Link from "next/link";
import Icon from "./Icon";
import { PROFILE } from "@/lib/profile";
import { btn } from "@/lib/ui";

interface Props {
  active?: "work" | "blog";
}

const SECTIONS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#publications", label: "Publications" },
];

export default function SiteNav({ active }: Props) {
  const link = (current: boolean) =>
    `pegas rounded-md px-3 py-1.5 hover:bg-krem ${current ? "font-semibold text-tinta" : "text-navy"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto grid h-16 max-w-[1184px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5"
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="Anla Harpanda, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-192.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="hidden whitespace-nowrap text-[17px] font-bold tracking-tight min-[400px]:inline">
            {PROFILE.name}
          </span>
        </Link>

        <div className="hidden items-center justify-center gap-1 text-[15px] md:flex">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className={link(s.label === "Work" && active === "work")}>
              {s.label}
            </Link>
          ))}
          <Link href="/blog" className={link(active === "blog")} aria-current={active === "blog" ? "page" : undefined}>
            Blog
          </Link>
        </div>

        <div className="flex items-center gap-1 justify-self-end text-[15px]">
          <Link href="/projects" className={`${link(active === "work")} md:hidden`}>
            Work
          </Link>
          <Link href="/blog" className={`${link(active === "blog")} md:hidden`}>
            Blog
          </Link>
          <a href={`mailto:${PROFILE.email}`} className={btn("primary", "ml-1 !min-h-10 !px-3.5")}>
            <Icon name="mail" size={16} />
            <span className="hidden sm:inline">Email me</span>
            <span className="sm:hidden">Email</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
