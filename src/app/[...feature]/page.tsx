import { localContent } from "@/lib/content/provider";
const articles = localContent.getArticles();
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site } from "@/config/site";
const services = localContent.getServices();
export const dynamicParams = false;
export function generateStaticParams() {
  const routes = [
    ...(site.features.services
      ? [
          { feature: ["services"] },
          ...services.map((s) => ({ feature: ["services", s.slug] })),
        ]
      : []),
    ...(site.features.articles && articles.length
      ? [
          { feature: ["notes"] },
          ...articles.map((a) => ({ feature: ["notes", a.slug] })),
        ]
      : []),
  ];
  return routes.length ? routes : [{ feature: ["__disabled-feature__"] }];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ feature: string[] }>;
}): Promise<Metadata> {
  const { feature } = await params;
  const item = services.find((s) => s.slug === feature[1]);
  const article = articles.find((a) => a.slug === feature[1]);
  return {
    title: article?.title || item?.title || "Services",
    description:
      article?.description || item?.summary || "Software engineering services.",
    alternates: { canonical: `/${feature.join("/")}/` },
  };
}
export default async function FeaturePage({
  params,
}: {
  params: Promise<{ feature: string[] }>;
}) {
  const { feature } = await params;
  if (feature[0] === "notes" && site.features.articles && articles.length) {
    const article = articles.find((a) => a.slug === feature[1]);
    if (feature.length > 1 && !article) notFound();
    return (
      <div className="shell page">
        <p className="eyebrow">ENGINEERING NOTES</p>
        <h1>
          {article?.title || "Notes"}
          <span className="accent">.</span>
        </h1>
        {article ? (
          <>
            <p className="page-intro">{article.description}</p>
            <p>
              {article.category} · {article.date} · {article.tags.join(" · ")}
            </p>
            <article className="about-prose">
              <article.Content />
            </article>
            {article.related.length > 0 && (
              <nav aria-label="Related articles">
                <h2>Related notes</h2>
                {articles
                  .filter((a) => article.related.includes(a.slug))
                  .map((a) => (
                    <Link key={a.slug} href={`/notes/${a.slug}/`}>
                      {a.title}
                    </Link>
                  ))}
              </nav>
            )}
          </>
        ) : (
          <div className="project-grid">
            {articles.map((a) => (
              <Link
                className="project-card"
                key={a.slug}
                href={`/notes/${a.slug}/`}
              >
                <h2>{a.title}</h2>
                <p>{a.description}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }
  if (!site.features.services || feature[0] !== "services") notFound();
  const item = services.find((s) => s.slug === feature[1]);
  if (feature.length > 1 && !item) notFound();
  return (
    <div className="shell page">
      <p className="eyebrow">ENGINEERING SERVICES</p>
      <h1>
        {item?.title || "Services"}
        <span className="accent">.</span>
      </h1>
      {item ? (
        <>
          <p className="page-intro">{item.summary}</p>
          <section className="case-section">
            <h2>Problems addressed</h2>
            <ul>
              {item.problems.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section className="case-section">
            <h2>Deliverables</h2>
            <ul>
              {item.deliverables.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <p>{item.technologies.join(" · ")}</p>
          {item.related.length > 0 && (
            <section className="related">
              <h2>Related work</h2>
              <div className="project-grid">
                {localContent
                  .getProjects()
                  .filter((p) => item.related.includes(p.id))
                  .map((p) => (
                    <Link
                      href={`/work/${p.slug}/`}
                      className="project-card"
                      key={p.id}
                    >
                      <h3>{p.title}</h3>
                      <p>{p.summary}</p>
                    </Link>
                  ))}
              </div>
            </section>
          )}
          {site.features.projectEnquiries && (
            <Link className="button primary" href="/contact/">
              Discuss a project →
            </Link>
          )}
        </>
      ) : (
        <>
          <p className="page-intro">
            Focused software development and integration capabilities.
          </p>
          <div className="project-grid">
            {services.map((s) => (
              <Link
                className="project-card"
                href={`/services/${s.slug}/`}
                key={s.slug}
              >
                <h2 className="card-title">{s.title}</h2>
                <p>{s.summary}</p>
                <span>Explore →</span>
              </Link>
            ))}
          </div>
          <section className="section">
            <h2>How engagements work</h2>
            <p>
              Discuss the problem, agree on scope, then deliver and review in
              stages.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
