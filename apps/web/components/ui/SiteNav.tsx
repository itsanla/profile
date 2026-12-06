import Link from "next/link";
import Icon from "./Icon";
import { PROFILE } from "@/lib/profile";

interface Props {
  active?: "work" | "blog";
}

export default function SiteNav({ active }: Props) {
  return (
    <header className="topbar">
      <nav className="topbar-in" aria-label="Main">
        <Link className="brand" href="/" aria-label="Anla Harpanda, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={30} height={30} />
          <span className="brand-name">Anla Harpanda</span>
        </Link>
        <div className="topbar-links">
          <Link
            className="tlink"
            href="/projects"
            aria-current={active === "work" ? "page" : undefined}
          >
            Work
          </Link>
          <Link
            className="tlink"
            href="/blog"
            aria-current={active === "blog" ? "page" : undefined}
          >
            Blog
          </Link>
          <a className="tlink" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
            CV
          </a>
          <a className="btn btn-ember btn-sm" href={`mailto:${PROFILE.email}`}>
            <Icon name="mail" size={16} />
            <span>Email</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
