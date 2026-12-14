import { z } from "zod";
import type { ComponentType } from "react";
const metadata = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date(),
  category: z.string().min(1),
  tags: z.array(z.string()),
  published: z.boolean(),
  related: z.array(z.string()),
});
export type Article = z.infer<typeof metadata> & { Content: ComponentType };
// Add approved MDX imports and metadata here; drafts remain ungenerated.
const entries: Article[] = [];
export const articles = entries
  .map(({ Content, ...value }) => ({ ...metadata.parse(value), Content }))
  .filter((x) => x.published);
