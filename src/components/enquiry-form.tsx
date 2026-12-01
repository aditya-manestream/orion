"use client";

import { useState, type FormEvent } from "react";
import { EMAIL, whatsappUrl } from "@/lib/contact";

const BUILDING_TYPES = [
  "Warehouse / industrial shed",
  "Manufacturing plant",
  "Agricultural infrastructure",
  "Institutional / commercial",
  "Other",
];

const TIMELINES = [
  "Immediate (0–3 months)",
  "3–6 months",
  "6–12 months",
  "Just exploring",
];

const inputClasses =
  "w-full border border-white/[0.16] bg-navy px-4 py-3 text-[16px] text-white placeholder:text-ink-800 outline-none transition-colors focus:border-rust";

const labelClasses =
  "font-mono text-[11px] tracking-[0.2em] text-ink-800 uppercase";

type Channel = "whatsapp" | "email";

function buildEnquiry(form: FormData) {
  const field = (key: string) => String(form.get(key) || "").trim() || "Not given";
  const name = field("name");
  const company = String(form.get("company") || "").trim();
  const lines = [
    `Name: ${name}`,
    `Company: ${field("company")}`,
    `Phone: ${field("phone")}`,
    `Email: ${field("email")}`,
    `Site location: ${field("location")}`,
    `Building type: ${field("buildingType")}`,
    `Approx. span / dimensions: ${field("span")}`,
    `Timeline: ${field("timeline")}`,
    "",
    "Message:",
    field("message"),
  ];
  return {
    subject: `Project enquiry: ${name}${company ? ` (${company})` : ""}`,
    body: lines.join("\n"),
  };
}

export function EnquiryForm() {
  const [sentVia, setSentVia] = useState<Channel | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel: Channel =
      submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";
    const { subject, body } = buildEnquiry(new FormData(event.currentTarget));

    if (channel === "whatsapp") {
      const url = whatsappUrl(`Hi Orion, I'd like to enquire about a project.\n\n${body}`);
      // New tab keeps the site open on desktop; phones hand off to the app.
      const win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url;
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setSentVia(channel);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={`mt-2 ${inputClasses}`}
            placeholder="Full name"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="company">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className={`mt-2 ${inputClasses}`}
            placeholder="Organisation (optional)"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className={`mt-2 ${inputClasses}`}
            placeholder="+91 00000 00000"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`mt-2 ${inputClasses}`}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="location">
            Site location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`mt-2 ${inputClasses}`}
            placeholder="City, district"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="buildingType">
            Building type
          </label>
          <select
            id="buildingType"
            name="buildingType"
            required
            defaultValue=""
            className={`mt-2 ${inputClasses} appearance-none`}
          >
            <option value="" disabled>
              Select one
            </option>
            {BUILDING_TYPES.map((type) => (
              <option key={type} value={type} className="bg-navy">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="span">
            Approx. span / dimensions
          </label>
          <input
            id="span"
            name="span"
            type="text"
            className={`mt-2 ${inputClasses}`}
            placeholder="e.g. 30m x 60m clear span"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="timeline">
            Project timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            required
            defaultValue=""
            className={`mt-2 ${inputClasses} appearance-none`}
          >
            <option value="" disabled>
              Select one
            </option>
            {TIMELINES.map((timeline) => (
              <option key={timeline} value={timeline} className="bg-navy">
                {timeline}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClasses} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={`mt-2 ${inputClasses} resize-none`}
          placeholder="Anything else that would help us scope this — utility factors, existing site conditions, occupancy plans."
        />
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          name="channel"
          value="whatsapp"
          className="bg-rust px-[34px] py-[19px] font-mono text-[13px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-rust-dark"
        >
          Send on WhatsApp
        </button>
        <button
          type="submit"
          name="channel"
          value="email"
          className="min-h-11 self-start font-mono text-[12px] tracking-[0.16em] text-ink-600 uppercase underline decoration-white/30 underline-offset-4 transition-colors hover:text-white sm:self-center"
        >
          Send by email instead
        </button>
      </div>

      {sentVia && (
        <p role="status" className="text-[15px] leading-[1.5] text-apricot">
          {sentVia === "whatsapp"
            ? "WhatsApp is opening with your details filled in. Tap send there and our team will reply on WhatsApp."
            : "Your email app is opening with your details filled in. Press send there and we will reply by email."}
        </p>
      )}
    </form>
  );
}
