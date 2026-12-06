import { PROFILE } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-in">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <div className="site-footer-links">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
