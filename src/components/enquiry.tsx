"use client";
import { useState } from "react";
import { site } from "@/config/site";
export function Enquiry() {
  const [error, setError] = useState("");
  return (
    <form
      className="enquiry"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const description = String(data.get("description") || "").trim();
        if (!name || !email || !description) {
          setError("Please complete the required fields.");
          return;
        }
        setError("");
        const body = `Name: ${name}\nEmail: ${email}\nCompany: ${data.get("company")}\nProject type: ${data.get("type")}\nBudget: ${data.get("budget")}\nTimeline: ${data.get("timeline")}\n\n${description}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
      }}
    >
      <h2>Project enquiry</h2>
      <p>
        This opens your email application so you can review and send the
        message.
      </p>
      <label>
        Name <input name="name" required maxLength={100} />
      </label>
      <label>
        Email <input name="email" type="email" required maxLength={254} />
      </label>
      <label>
        Company (optional) <input name="company" maxLength={100} />
      </label>
      <label>
        Project type <input name="type" maxLength={100} />
      </label>
      <label>
        Project description{" "}
        <textarea name="description" required maxLength={3000} />
      </label>
      <label>
        Budget range (optional) <input name="budget" maxLength={100} />
      </label>
      <label>
        Timeline (optional) <input name="timeline" maxLength={100} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="button primary" type="submit">
        Open email draft
      </button>
    </form>
  );
}
