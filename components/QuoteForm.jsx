"use client";
import { useState } from "react";

export default function QuoteForm({ children, ...props }) {
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (pending || data.get("company_imp") || !form.reportValidity()) return;
    setPending(true);
    setError(false);
    try {
      const response = await fetch("https://tcsuit.com/api/lead-submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sip": "198.54.120.117",
        },
        body: JSON.stringify({
          first_name: data.get("first_name"),
          email: data.get("email"),
          phone_number: data.get("phone_number"),
          message: data.get("message"),
          source: "2",
          source_link: location.href,
          brand_id: "86",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.status || !result.lead_id)
        throw new Error("Submission failed");
      location.assign(
        "https://www.webdesigntorque.com/lp2/step-2.php?id=" +
          encodeURIComponent(result.lead_id),
      );
    } catch {
      setError(true);
      setPending(false);
    }
  }
  return (
    <form {...props} onSubmit={submit} aria-busy={pending}>
      {children}
      <input type="hidden" name="company_imp" autoComplete="off" />
      {error && (
        <p role="alert">
          We couldn't send your inquiry. Please try again or call (877)
          514-4860.
        </p>
      )}
    </form>
  );
}
