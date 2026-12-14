import { z } from "zod";
import type { ComponentType } from "react";
import Fixture from "../../../tests/fixtures/article.mdx";
const metadata = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date(),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)),
  published: z.boolean(),
  related: z.array(z.string()),
});
export type Article = z.infer<typeof metadata> & { Content: ComponentType };
// Register approved MDX imports here. Drafts have published: false.
const entries: Article[] = [];
const fixtures: Article[] =
  process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FIXTURES === "true"
    ? [
        {
          slug: "local-test-fixture",
          title: "Local test fixture",
          description: "Fixture for automated tests.",
          date: "2026-01-01",
          category: "Tests",
          tags: ["fixture"],
          published: true,
          related: [],
          Content: Fixture,
        },
      ]
    : [];
export function validateArticles(input: Article[]): Article[] {
  const parsed = input.map(({ Content, ...value }) => ({
    ...metadata.parse(value),
    Content,
  }));
  const slugs = new Set(parsed.map((x) => x.slug));
  if (slugs.size !== parsed.length) throw new Error("Duplicate article slug");
  for (const article of parsed)
    for (const related of article.related)
      if (!slugs.has(related) || related === article.slug)
        throw new Error(`Invalid related article: ${related}`);
  return parsed;
}
export const articles = validateArticles([...entries, ...fixtures]).filter(
  (x) => x.published,
);
