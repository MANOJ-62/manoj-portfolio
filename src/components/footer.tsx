import Link from "next/link";
import { site } from "@/config/site";
export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <Link href="/" className="wordmark">
            MR<span>.</span>
          </Link>
          <p>Thoughtful engineering, built to last.</p>
        </div>
        <div className="footer-links">
          <a href={site.github}>GitHub ↗</a>
          <a href={site.linkedin}>LinkedIn ↗</a>
          <a href={`mailto:${site.email}`}>Email ↗</a>
        </div>
        <p className="mono">© {new Date().getFullYear()} MANOJ R</p>
      </div>
    </footer>
  );
}
