import { projects } from "../src/content/projects";
import { services } from "../src/features/services/content";
const ids = new Set(projects.map((project) => project.id));
const slugs = new Set<string>();
for (const service of services) {
  if (slugs.has(service.slug))
    throw new Error(`Duplicate service slug: ${service.slug}`);
  slugs.add(service.slug);
  for (const id of service.related)
    if (!ids.has(id))
      throw new Error(`Unknown project ${id} in service ${service.slug}`);
}
console.log(
  `Validated ${projects.length} published projects and ${services.length} services`,
);
