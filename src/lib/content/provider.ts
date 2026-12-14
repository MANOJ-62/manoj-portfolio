import { projects } from "@/content/projects";
import { services } from "@/features/services/content";
/** Boundary for replacing local content with another validated source. */
export interface ContentProvider {
  getProjects: () => typeof projects;
  getServices: () => typeof services;
}
export const localContent: ContentProvider = {
  getProjects: () => projects,
  getServices: () => services,
};
