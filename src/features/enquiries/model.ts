import { z } from "zod";
const fields = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  description: z.string().trim().min(1, "Describe your project.").max(3000),
  company: z.string().max(100),
  type: z.string().max(100),
  budget: z.string().max(100),
  timeline: z.string().max(100),
});
export type EnquiryInput = z.infer<typeof fields>;
export function parseEnquiry(data: FormData) {
  return fields.safeParse(
    Object.fromEntries(
      [
        "name",
        "email",
        "description",
        "company",
        "type",
        "budget",
        "timeline",
      ].map((key) => [key, String(data.get(key) || "")]),
    ),
  );
}
export function enquiryMailto(input: EnquiryInput, email: string) {
  const body = `Name: ${input.name}\nEmail: ${input.email}\nCompany: ${input.company}\nProject type: ${input.type}\nBudget: ${input.budget}\nTimeline: ${input.timeline}\n\n${input.description}`;
  return `mailto:${email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
}
