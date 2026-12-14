import { describe, it, expect } from "vitest";
import { parseEnquiry, enquiryMailto } from "./model";
describe("project enquiry", () => {
  it("rejects missing and invalid values", () => {
    const f = new FormData();
    f.set("email", "invalid");
    expect(parseEnquiry(f).success).toBe(false);
  });
  it("encodes a reviewed draft without sending it", () => {
    const f = new FormData();
    f.set("name", "Manoj & Co");
    f.set("email", "user@example.test");
    f.set("description", "A safe project");
    const result = parseEnquiry(f);
    expect(result.success).toBe(true);
    if (result.success)
      expect(
        decodeURIComponent(enquiryMailto(result.data, "hello@example.test")),
      ).toContain("Manoj & Co");
  });
});
