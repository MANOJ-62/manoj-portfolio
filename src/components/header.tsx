"use client";
import { articles } from "@/features/articles/content";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, site } from "@/config/site";
type Theme = "system" | "light" | "dark";
export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark" || saved === "system")
          setTheme(saved);
      } catch {}
    }, 0);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  function changeTheme(value: Theme) {
    setTheme(value);
    try {
      localStorage.setItem("theme", value);
    } catch {}
    document.documentElement.dataset.theme =
      value === "system"
        ? matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : value;
  }
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: light)");
    const update = () => {
      if (theme === "system")
        document.documentElement.dataset.theme = media.matches
          ? "light"
          : "dark";
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [theme]);
  return (
    <header className="header">
      <div className="shell nav">
        <Link href="/" className="wordmark" aria-label="MR. — Manoj R home">
          MR<span>.</span>
        </Link>
        <nav
          id="mobile-menu"
          className={open ? "navlinks open" : "navlinks"}
          aria-label="Main navigation"
        >
          {[
            ...navigation,
            ...(site.features.services
              ? [{ label: "Services", href: "/services/" }]
              : []),
            ...(site.features.articles && articles.length > 0
              ? [{ label: "Notes", href: "/notes/" }]
              : []),
          ].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={
                pathname === n.href || pathname === n.href.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          {site.features.resume && site.resume && (
            <a href={site.resume} download>
              Resume ↗
            </a>
          )}
        </nav>
        <div className="nav-actions">
          <label className="theme-control">
            <span className="sr-only">Color theme</span>
            <select
              value={theme}
              onChange={(e) => changeTheme(e.target.value as Theme)}
              aria-label="Color theme"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <button
            ref={button}
            className="icon-button menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
