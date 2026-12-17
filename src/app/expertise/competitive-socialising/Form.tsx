"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { trackGA4Event } from "@/lib/analytics";
export function EnquiryForm({ service = "General" }: { service?: string }) {
  const router = useRouter();
  const started = useRef(false);
  const reportedErrors = useRef(new Set<string>());

  function trackStart() {
    if (started.current) return;
    started.current = true;
    trackGA4Event("enquiry_form_start", { enquiry_service: service, form_location: window.location.pathname });
  }

  function trackInvalid(event: FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
    if (field.name === "bot-field") return;
    const reason = field.validity.valueMissing ? "required" : field.validity.typeMismatch ? "format" : "invalid";
    const key = field.name + ":" + reason;
    if (reportedErrors.current.has(key)) return;
    reportedErrors.current.add(key);
    trackGA4Event("enquiry_form_error", {
      enquiry_service: service, form_location: window.location.pathname,
      field_name: field.name, error_type: reason,
    });
  }
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    trackStart();
    reportedErrors.current.clear();
    trackGA4Event("enquiry_form_submit", { enquiry_service: service, form_location: window.location.pathname });
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    data.set("message", ["Role: " + data.get("role"), "Site: " + data.get("location"), "", data.get("message")].join("\n"));
    data.delete("role");
    data.delete("location");
    try {
      const response = await fetch("/form-handler/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });

      if (!response.ok) throw new Error("Submission failed");
      trackGA4Event("generate_lead", { enquiry_service: service, form_location: window.location.pathname });
      router.push("/thank-you/");
    } catch {
      trackGA4Event("enquiry_form_error", { enquiry_service: service, form_location: window.location.pathname, error_type: "submission_failed" });
      setError("Something went wrong. Please try again or email hello@smithanddevil.com.");
      setSubmitting(false);
    }
  }

  return (
    <form name="project-enquiry" method="POST" action="/form-handler/" onInputCapture={trackStart} onInvalidCapture={trackInvalid} onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="project-enquiry" />
      <input type="hidden" name="service" value={service} />
      <input hidden name="bot-field" autoComplete="off" />
      <label>Name<input required autoComplete="name" name="name" /></label>
      <label>Email<input required type="email" autoComplete="email" name="email" /></label>
      <label>Organisation<input autoComplete="organization" name="organisation" /></label>
      <label>Your role<select name="role"><option value="">Choose a role</option>{["Operator","Landlord or developer","Council","Investor","Brand"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Site location<input name="location" placeholder="Town or area, if known" /></label>
      <label>Stage<select name="project_stage"><option value="">Choose a stage</option>{["Exploring an idea","Looking for a site","Site secured","In design or build","Already open"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={{gridColumn:"1/-1"}}>Message<textarea required rows={4} name="message" /></label>
      <button disabled={submitting} type="submit">{submitting ? "Sending…" : "Talk about your site"}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
