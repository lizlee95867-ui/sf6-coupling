"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Upload, CheckCircle2, Ruler } from "lucide-react";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";

export default function MatchByPhotoPage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [outerDiameter, setOuterDiameter] = useState("");
  const [pitch, setPitch] = useState("");
  const [oemBrand, setOemBrand] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-[1600px] bg-white">
      <CatalogSidebar />

      <div className="min-w-0 flex-1 px-5 py-5 lg:px-7 lg:py-6">
        <div className="border-b border-gray-200 pb-4">
          <p className="text-[11.5px] text-gray-500">
            <Link href="/" className="text-[#006837] hover:underline">
              Home
            </Link>{" "}
            / Match by Photo
          </p>
          <h1 className="mt-1 text-[19px] font-bold text-[#006837]">
            Match by Photo
          </h1>
          <p className="mt-1 text-[12.5px] text-gray-600">
            Upload a photo of your SF6 coupling or GIS filling port next to a caliper or ruler so we can identify the matching part.
          </p>
        </div>

        {submitted ? (
          <div className="mt-6 max-w-xl rounded-[2px] border border-[#006837]/30 bg-[#eef6f1] p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006837]" />
              <div>
                <h2 className="text-sm font-bold text-gray-900">
                  Photo Match Request Received
                </h2>
                <p className="mt-1 text-xs leading-5 text-gray-700">
                  Your request{fileName ? ` (${fileName})` : ""} has been received. We will reply to{" "}
                  <span className="font-semibold">{email}</span> with matching part details.
                </p>
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setPreviewUrl(null);
                      setFileName("");
                    }}
                    className="rounded bg-[#006837] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#00522b]"
                  >
                    Submit Another Port
                  </button>
                  <Link
                    href="/catalog"
                    className="rounded border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Back to Catalog
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 grid max-w-4xl gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="block text-[12px] font-bold text-gray-800">
                1. Coupling / Port Photo
              </p>
              <label
                htmlFor="match-photo-file"
                className="mt-2 flex aspect-square cursor-pointer flex-col items-center justify-center rounded-[2px] border-2 border-dashed border-gray-300 bg-[#f8f9fa] p-4 text-center transition hover:border-[#006837]"
              >
                {previewUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={previewUrl}
                    alt="Uploaded preview"
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-[#006837]" />
                    <span className="mt-2 text-xs font-semibold text-gray-800">
                      Click to upload JPG / PNG photo
                    </span>
                    <span className="mt-1 text-[11px] text-gray-500">
                      Include a caliper or ruler in frame for fastest identification
                    </span>
                  </>
                )}
                <input
                  id="match-photo-file"
                  name="photo"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {fileName && (
                <p className="mt-1.5 truncate text-[11.5px] text-gray-600">
                  Selected: <span className="font-mono">{fileName}</span>
                </p>
              )}
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-800">
                <Ruler className="h-4 w-4 text-[#006837]" />
                <span>2. Caliper Dimensions &amp; Equipment Info</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="match-od"
                    className="mb-1 block text-[11.5px] font-semibold text-gray-700"
                  >
                    Thread OD / ID (mm)
                  </label>
                  <input
                    id="match-od"
                    name="outerDiameter"
                    type="text"
                    value={outerDiameter}
                    onChange={(e) => setOuterDiameter(e.target.value)}
                    placeholder="e.g. 26.4 mm or M20"
                    className="w-full rounded-[2px] border border-gray-300 px-3 py-1.5 text-[12.5px] focus:border-[#006837] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="match-pitch"
                    className="mb-1 block text-[11.5px] font-semibold text-gray-700"
                  >
                    Thread Pitch / Type (if known)
                  </label>
                  <input
                    id="match-pitch"
                    name="pitch"
                    type="text"
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="e.g. 1.5 mm, G1/2, CGA 590"
                    className="w-full rounded-[2px] border border-gray-300 px-3 py-1.5 text-[12.5px] focus:border-[#006837] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="match-oem"
                    className="mb-1 block text-[11.5px] font-semibold text-gray-700"
                  >
                    Switchgear OEM / Model
                  </label>
                  <input
                    id="match-oem"
                    name="oemBrand"
                    type="text"
                    value={oemBrand}
                    onChange={(e) => setOemBrand(e.target.value)}
                    placeholder="e.g. Siemens 8DN8, ABB ELK-04"
                    className="w-full rounded-[2px] border border-gray-300 px-3 py-1.5 text-[12.5px] focus:border-[#006837] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="match-email"
                    className="mb-1 block text-[11.5px] font-semibold text-gray-700"
                  >
                    Work Email *
                  </label>
                  <input
                    id="match-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@utility.com"
                    className="w-full rounded-[2px] border border-gray-300 px-3 py-1.5 text-[12.5px] focus:border-[#006837] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="match-notes"
                  className="mb-1 block text-[11.5px] font-semibold text-gray-700"
                >
                  Additional Notes
                </label>
                <textarea
                  id="match-notes"
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Target hose connection (DN8 / DN20), required quantity, or pressure rating..."
                  className="w-full rounded-[2px] border border-gray-300 px-3 py-1.5 text-[12.5px] focus:border-[#006837] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-[3px] bg-[#006837] px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#00522b]"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
