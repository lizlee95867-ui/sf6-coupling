"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Printer, Search } from "lucide-react";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";
import { catalogProducts } from "@/lib/catalog";

const THREAD_REFERENCE = [
  { standard: "CGA 590 (US SF6 Bottle)", thread: '0.960"-14NGO-LH-EXT', dn: "DN8", partNo: "3-245-R001 P", slug: "3-245-r001-p" },
  { standard: "DIN 477 No. 6 (EU New SF6)", thread: 'W 21.8 × 1/14"', dn: "DN8", partNo: "3-316-R001 P", slug: "3-316-r001-p" },
  { standard: "DIN 477 No. 7 (CN SF6)", thread: "G 5/8", dn: "DN8", partNo: "3-643-R001 P", slug: "3-643-r001-p" },
  { standard: "DIN 477 No. 8 (Reuse Bottle)", thread: '1" Thread', dn: "DN8", partNo: "3-851-R002 P", slug: "3-851-r002-p" },
  { standard: "BS No. 3 (UK SF6 Bottle)", thread: "G 5/8", dn: "DN8", partNo: "3-245-R002 P", slug: "3-245-r002-p" },
  { standard: "Siemens GIS Adapter", thread: 'G 1 1/4" / M20', dn: "DN8 / DN20", partNo: "SK-279-R002 P", slug: "sk-279-r002-p" },
  { standard: "ABB / ASEA GIS Adapter", thread: "ASEA Coupling", dn: "DN20", partNo: "6-1033-R001", slug: "6-1033-r001" },
  { standard: "Westinghouse Switchgear", thread: "Westinghouse Port", dn: "DN20", partNo: "6-1027-R001", slug: "6-1027-r001" },
  { standard: "Magrini Switchgear", thread: "Magrini Port", dn: "DN20", partNo: "6-1058-R001", slug: "6-1058-r001" },
  { standard: "Hansen Quick-Connect", thread: "Hansen Coupling", dn: "DN20", partNo: "3-920-R002 P", slug: "3-920-r002-p" },
  { standard: "Whitworth Pipe Thread Plug", thread: "G 1/2 A", dn: "General", partNo: "VST03/G1/2A T", slug: "vst03-g1-2a-t" },
  { standard: "Metric Fine Thread Plug", thread: "M16 × 1.5", dn: "General", partNo: "VST03/M16X1,5", slug: "vst03-m16x1-5" },
];

export default function CrossReferencePage() {
  const [filter, setFilter] = useState("");
  const q = filter.trim().toLowerCase();

  const rows = THREAD_REFERENCE.filter(
    (r) =>
      !q ||
      r.standard.toLowerCase().includes(q) ||
      r.thread.toLowerCase().includes(q) ||
      r.partNo.toLowerCase().includes(q) ||
      r.dn.toLowerCase().includes(q)
  );

  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-[1600px] bg-white">
      <CatalogSidebar />

      <div className="min-w-0 flex-1 px-5 py-5 lg:px-7 lg:py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
          <div>
            <p className="text-[11.5px] text-gray-500">
              <Link href="/" className="text-[#006837] hover:underline">
                Home
              </Link>{" "}
              / OEM Cross-Reference &amp; Thread Chart
            </p>
            <h1 className="mt-1 text-[19px] font-bold text-[#006837]">
              2026 SF6 Thread &amp; OEM Switchgear Cross-Reference Guide
            </h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#006837] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#006837] hover:bg-[#eef6f1]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save as PDF
          </button>
        </div>

        <div className="mt-4 flex max-w-md items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
            <input
              id="cross-ref-filter"
              name="filter"
              type="search"
              aria-label="Filter thread chart"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter by OEM, CGA 590, DIN 477, G 1/2, M16..."
              className="w-full rounded-[2px] border border-gray-300 py-1.5 pl-8 pr-3 text-[12.5px] focus:border-[#006837] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[2px] border border-gray-200">
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-gray-200 bg-[#f4f5f6] text-[12px] font-bold text-gray-700">
                <th className="px-3.5 py-2.5">OEM / Standard Connection</th>
                <th className="px-3.5 py-2.5">Thread / Interface Spec</th>
                <th className="px-3.5 py-2.5">Nominal Size</th>
                <th className="px-3.5 py-2.5">Compatible Part #</th>
                <th className="px-3.5 py-2.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {rows.map((r) => (
                <tr key={r.partNo} className="hover:bg-[#f9fbfa]">
                  <td className="px-3.5 py-2.5 font-semibold text-gray-900">
                    {r.standard}
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-gray-700">
                    {r.thread}
                  </td>
                  <td className="px-3.5 py-2.5 text-gray-700">{r.dn}</td>
                  <td className="px-3.5 py-2.5 font-mono font-bold text-[#006837]">
                    {r.partNo}
                  </td>
                  <td className="px-3.5 py-2.5 text-right">
                    <Link
                      href={`/products/${r.slug}`}
                      className="font-semibold text-[#006837] hover:underline"
                    >
                      View Part &amp; CAD →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[12px] text-gray-500">
          Showing {rows.length} primary thread standards out of {catalogProducts.length} stocked SF6 components.{" "}
          <Link href="/match-by-photo" className="font-semibold text-[#006837] hover:underline">
            Can&apos;t find your thread? Upload a photo for 24h matching →
          </Link>
        </p>
      </div>
    </div>
  );
}
