import { describe, it, expect } from "vitest";
import { projects, validateProjects } from "./projects";
describe("project content", () => {
  it("has unique published slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });
  it("rejects duplicate slugs", () => {
    expect(() => validateProjects([projects[0], projects[0]])).toThrow();
  });
  it("rejects invalid related-project references", () => {
    expect(() =>
      validateProjects([{ ...projects[0], related: ["missing"] }]),
    ).toThrow();
  });
  it("rejects unsupported statuses", () => {
    expect(() =>
      validateProjects([{ ...projects[0], status: "invented" }]),
    ).toThrow();
  });
});
