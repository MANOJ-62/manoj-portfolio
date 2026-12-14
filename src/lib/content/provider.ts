import * as profile from "@/content/profile";
import { credentials, recognition } from "@/content/credentials";
import { projects, type Project } from "@/content/projects";
import { services } from "@/features/services/content";
import { articles, type Article } from "@/features/articles/content";
import MerchantCase from "@/content/case-studies/event-driven-merchant-servicing.mdx";
import type { ComponentType } from "react";
export interface ContentProvider {
  getProfile: () => typeof profile;
  getCredentials: () => typeof credentials;
  getRecognition: () => typeof recognition;
  getProjects: () => Project[];
  getServices: () => typeof services;
  getArticles: () => Article[];
  getCaseContent: (slug: string) => ComponentType | undefined;
}
const caseContent: Record<string, ComponentType> = {
  "event-driven-merchant-servicing": MerchantCase,
};
export const localContent: ContentProvider = {
  getProfile: () => profile,
  getCredentials: () => credentials,
  getRecognition: () => recognition,
  getProjects: () => projects,
  getServices: () => services,
  getArticles: () => articles,
  getCaseContent: (slug) => caseContent[slug],
};
