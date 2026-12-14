import type { Metadata } from "next";
import { localContent } from "@/lib/content/provider";
const articles = localContent.getArticles();
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/config/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Manoj R | Senior Java Backend Engineer",
    template: "%s | Manoj R",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Manoj R | Senior Java Backend Engineer",
    description: site.description,
    url: site.url,
    images: ["/og.svg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};
const themeScript = `try { var t=localStorage.getItem('theme'); document.documentElement.dataset.theme=(t==='light'||t==='dark') ? t : (matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'); } catch(e) {}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              url: site.url,
              jobTitle: site.title,
              sameAs: [site.github, site.linkedin],
            }),
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header showArticles={site.features.articles && articles.length > 0} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
