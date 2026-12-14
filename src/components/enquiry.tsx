"use client";
import { useState } from "react";
import { site } from "@/config/site";
import { parseEnquiry, enquiryMailto } from "@/features/enquiries/model";
export function Enquiry() {
  const [error, setError] = useState("");
  return (
    <form
      className="enquiry"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const result = parseEnquiry(new FormData(e.currentTarget));
        if (!result.success) {
          setError(result.error.issues.map((issue) => issue.message).join(" "));
          return;
        }
        setError("");
        window.location.href = enquiryMailto(result.data, site.email);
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
