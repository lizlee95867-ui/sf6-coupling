"use client";

import { useRef, useState } from "react";

const COUNTRIES = [
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Czech Republic",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "India",
  "Indonesia",
  "Ireland",
  "Italy",
  "Japan",
  "Kazakhstan",
  "Malaysia",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Oman",
  "Pakistan",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Thailand",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
];

type ContactInquiryFormProps = {
  legalName: string;
  referer: string;
  categories: string[];
  initialMessage: string;
};

export function ContactInquiryForm({
  legalName,
  referer,
  categories,
  initialMessage,
}: ContactInquiryFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>("");

  return (
    <form
      method="POST"
      action="/api/inquiry"
      encType="multipart/form-data"
      className="mt-6 space-y-5"
    >
      <input type="hidden" name="from_company" value={legalName} />
      <input type="hidden" name="referer" value={referer} />
      <input type="hidden" name="success_path" value="/inquiry/success" />
      <input type="hidden" name="failure_path" value="/contact" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#0d2240]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Email <span className="text-[#0d1f3c]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#0d2240]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            name="company"
            autoComplete="organization"
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#0d2240]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-country"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Country / Region
          </label>
          <select
            id="contact-country"
            name="country"
            autoComplete="country-name"
            defaultValue=""
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#0d2240]"
          >
            <option value="">Select country or region</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#0d2240]"
          />
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
          >
            Product / Inquiry Category <span className="text-[#0d1f3c]">*</span>
          </label>
          <select
            id="product-category"
            name="product_category"
            required
            defaultValue=""
            className="h-10 w-full rounded-[3px] border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#0d2240]"
          >
            <option value="" disabled>
              Select category
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
            <option value="Spare Parts & After-Sales">
              Spare Parts &amp; After-Sales
            </option>
            <option value="Project / Customized Solution">
              Project / Customized Solution
            </option>
            <option value="Service & Technical Support">
              Service &amp; Technical Support
            </option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold text-[#0d1f3c]"
        >
          Project Details / Message <span className="text-[#0d1f3c]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="content"
          rows={5}
          required
          defaultValue={initialMessage}
          placeholder="Share your target model, gas volume, or project requirements."
          className="w-full resize-y rounded-[3px] border border-slate-300 bg-white px-3 py-2.5 text-sm leading-6 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#0d2240]"
        />
      </div>

      <div className="flex items-center justify-between gap-4 rounded-[3px] border border-slate-200 bg-[#f4f6f9] px-4 py-3">
        <span className="truncate text-xs text-slate-600">
          {fileName
            ? `Selected file: ${fileName}`
            : "Attach Specification or BOQ — Optional, PDF/XLSX/DOCX"}
        </span>
        <input
          ref={fileInputRef}
          id="contact-attachment"
          type="file"
          name="attachment"
          accept=".pdf,.xlsx,.xls,.docx,.doc"
          aria-label="Attach Specification or BOQ"
          onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 text-xs font-bold text-[#0d1f3c] transition hover:text-[#003a79] hover:underline"
        >
          Choose File
        </button>
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-[3px] bg-[#0d2240] px-7 py-3 text-xs font-bold text-white transition hover:bg-[#173663]"
        >
          Send Inquiry
        </button>
      </div>
    </form>
  );
}
