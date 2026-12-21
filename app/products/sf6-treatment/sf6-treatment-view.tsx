"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, SlidersHorizontal } from "lucide-react";
import {
  treatmentComparisonModels,
  treatmentComparisonRows,
  treatmentEquipmentCards,
  treatmentHero,
  treatmentProjectCta,
  treatmentSchematic,
  treatmentWhyChooseUs,
  type TreatmentEquipmentCard,
} from "./data";

const tagFilters: Array<"All" | TreatmentEquipmentCard["tag"]> = [
  "All",
  "Reuse",
  "Centralized",
  "UHV",
  "Mobile",
];

export function Sf6TreatmentView() {
  const [selectedTag, setSelectedTag] =
    useState<(typeof tagFilters)[number]>("All");
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const visibleEquipment =
    selectedTag === "All"
      ? treatmentEquipmentCards
      : treatmentEquipmentCards.filter((item) => item.tag === selectedTag);

  return (
    <div className="bg-white text-slate-800">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#061835] via-[#0a2956] to-[#003a79] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {treatmentHero.title}
            </h1>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-200 sm:text-[15px]">
              {treatmentHero.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#equipment-lineup"
                className="inline-flex items-center gap-2 rounded-full bg-[#00a6df] px-6 py-3 text-sm font-bold text-[#051a3c] transition hover:bg-cyan-300"
              >
                Explore Treatment Equipment
                <ArrowRight size={16} />
              </a>
              <a
                href="#equipment-comparison"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Compare Models
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-5 py-3 text-sm font-bold text-cyan-200 transition hover:bg-white/10 hover:text-white"
              >
                Contact a Specialist
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#081f44] shadow-2xl">
              <Image
                src={treatmentHero.image}
                alt={treatmentHero.imageAlt}
                data-image-name={treatmentHero.title}
                width={treatmentHero.imageWidth}
                height={treatmentHero.imageHeight}
                loading="eager"
                preload
                sizes="(min-width:1024px) 42vw, 100vw"
                className="aspect-[1358/1159] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SF6 Reuse & Regeneration — 1:1 Flowchart Schematic */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#071b3d] sm:text-3xl">
            {treatmentSchematic.title}
          </h2>

          {/* Desktop 1:1 Exact Diagram Canvas (2 rows of 3 subsystems below central unit) */}
          <div className="relative mt-8 hidden aspect-[1200/660] w-full select-none lg:block">
            {/* Subtle centered industrial background watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[18%] inset-y-[10%] overflow-hidden opacity-[0.07]"
              style={{
                maskImage:
                  "radial-gradient(ellipse at center, black 42%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 42%, transparent 78%)",
              }}
            >
              <Image
                src="/pics/solutions/underground-gis/underground-substation-solution-banner.webp"
                alt=""
                width={1920}
                height={800}
                sizes="64vw"
                className="h-full w-full object-cover grayscale"
              />
            </div>

            {/* Orthogonal Connector Lines & Junction Dots */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 660"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Left GIS -> Top Deep Purification Unit (solid dark navy) */}
              <path
                d="M 212 286 H 268 V 92 H 492"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <circle cx="212" cy="286" r="4.2" fill="#133154" />
              <circle cx="268" cy="286" r="4.2" fill="#133154" />
              <circle cx="492" cy="92" r="4.5" fill="#133154" />

              {/* Left GIS -> Bottom-Left Vacuum Compressor (dashed teal) */}
              <path
                d="M 268 292 V 554 H 326"
                stroke="#0f766e"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
              <circle cx="326" cy="554" r="4.5" fill="#0f766e" />

              {/* Top Unit -> Row 1 Subsystems (navy T-rail + teal terminal dots) */}
              <path d="M 600 206 V 254" stroke="#133154" strokeWidth="1.8" />
              <path
                d="M 400 286 V 254 H 800 V 286"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <path d="M 600 254 V 286" stroke="#133154" strokeWidth="1.8" />
              <circle cx="600" cy="206" r="4" fill="#133154" />
              <circle cx="600" cy="254" r="4.5" fill="#133154" />
              <circle cx="400" cy="286" r="4.5" fill="#0f766e" />
              <circle cx="600" cy="286" r="4.5" fill="#0f766e" />
              <circle cx="800" cy="286" r="4.5" fill="#0f766e" />

              {/* Row 1 -> Row 2 Vertical Drops (3 columns) */}
              <path d="M 400 452 V 486" stroke="#133154" strokeWidth="1.8" />
              <circle cx="400" cy="486" r="4.5" fill="#0f766e" />

              <path d="M 600 452 V 486" stroke="#133154" strokeWidth="1.8" />
              <circle cx="600" cy="486" r="4.5" fill="#0f766e" />

              <path d="M 800 452 V 486" stroke="#133154" strokeWidth="1.8" />
              <circle cx="800" cy="486" r="4.5" fill="#0f766e" />

              {/* Top Unit -> Right SF6 Cylinder Storage (solid dark navy) */}
              <path
                d="M 708 92 H 932 V 286 H 980"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <circle cx="708" cy="92" r="4.5" fill="#133154" />
              <circle cx="932" cy="286" r="4.2" fill="#133154" />
              <circle cx="980" cy="286" r="4.2" fill="#133154" />

              {/* Right SF6 Cylinder Storage -> Bottom-Right Booster (dashed teal) */}
              <path
                d="M 932 292 V 554 H 874"
                stroke="#0f766e"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
              <circle cx="874" cy="554" r="4.5" fill="#0f766e" />
            </svg>

            {/* Left Node: GIS Compartment */}
            <div className="absolute left-[10.33%] top-[43.33%] w-[14.67%] -translate-x-1/2 -translate-y-1/2">
              <div className="aspect-square w-full overflow-hidden rounded-full border-2 border-[#0b2545] bg-slate-100">
                <Image
                  src={treatmentSchematic.source.image}
                  alt={treatmentSchematic.source.label}
                  data-image-name={treatmentSchematic.source.label}
                  width={treatmentSchematic.source.width}
                  height={treatmentSchematic.source.height}
                  sizes="180px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                {treatmentSchematic.source.label}
              </p>
            </div>

            {/* Top Center Node: SF6 Deeply Purification Equipment */}
            <div className="absolute left-[50%] top-[1.5%] h-[23.5%] w-[18%] -translate-x-1/2">
              <div className="flex h-full w-full items-center justify-center">
                <Image
                  src={treatmentSchematic.coreUnit.image}
                  alt={treatmentSchematic.coreUnit.label}
                  data-image-name={treatmentSchematic.coreUnit.label}
                  width={treatmentSchematic.coreUnit.width}
                  height={treatmentSchematic.coreUnit.height}
                  sizes="220px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-center text-base font-bold text-[#0b1b3d]">
                {treatmentSchematic.coreUnit.label}
              </p>
            </div>

            {/* Row 1 Subsystems: Oil-Free Compressor | Vacuum Pump | Filter */}
            {treatmentSchematic.row1.map((item, idx) => {
              const leftClass =
                idx === 0
                  ? "left-[33.33%]"
                  : idx === 1
                    ? "left-[50%]"
                    : "left-[66.67%]";
              return (
                <div
                  key={item.id}
                  className={`absolute ${leftClass} top-[44.5%] h-[18%] w-[13.5%] -translate-x-1/2`}
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.label}
                      data-image-name={item.label}
                      width={item.width}
                      height={item.height}
                      sizes="160px"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <p className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                    {item.label}
                  </p>
                </div>
              );
            })}

            {/* Row 2 Subsystems: Vacuum Compressor | Refrigerator Unit | Booster */}
            {treatmentSchematic.row2.map((item, idx) => {
              const leftClass =
                idx === 0
                  ? "left-[33.33%]"
                  : idx === 1
                    ? "left-[50%]"
                    : "left-[66.67%]";
              return (
                <div
                  key={item.id}
                  className={`absolute ${leftClass} top-[75.5%] h-[16.5%] w-[13.5%] -translate-x-1/2`}
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.label}
                      data-image-name={item.label}
                      width={item.width}
                      height={item.height}
                      sizes="160px"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <p className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                    {item.label}
                  </p>
                </div>
              );
            })}

            {/* Right Node: SF6 Cylinder Storage */}
            <div className="absolute left-[89.5%] top-[43.33%] w-[15.67%] -translate-x-1/2 -translate-y-1/2">
              <div className="aspect-square w-full overflow-hidden rounded-xs bg-slate-100">
                <Image
                  src={treatmentSchematic.storage.image}
                  alt={treatmentSchematic.storage.label}
                  data-image-name={treatmentSchematic.storage.label}
                  width={treatmentSchematic.storage.width}
                  height={treatmentSchematic.storage.height}
                  sizes="190px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                {treatmentSchematic.storage.label}
              </p>
            </div>
          </div>

          {/* Mobile & Tablet Clean Schematic Fallback */}
          <div className="mt-8 space-y-8 lg:hidden">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-[#0b2545] bg-slate-100">
                  <Image
                    src={treatmentSchematic.source.image}
                    alt={treatmentSchematic.source.label}
                    width={treatmentSchematic.source.width}
                    height={treatmentSchematic.source.height}
                    sizes="128px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-center text-sm font-bold text-[#0b1b3d]">
                  {treatmentSchematic.source.label}
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex h-36 w-40 items-center justify-center">
                  <Image
                    src={treatmentSchematic.coreUnit.image}
                    alt={treatmentSchematic.coreUnit.label}
                    width={treatmentSchematic.coreUnit.width}
                    height={treatmentSchematic.coreUnit.height}
                    sizes="160px"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-bold text-[#0b1b3d]">
                  {treatmentSchematic.coreUnit.label}
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="aspect-square w-36 overflow-hidden rounded-xs bg-slate-100">
                  <Image
                    src={treatmentSchematic.storage.image}
                    alt={treatmentSchematic.storage.label}
                    width={treatmentSchematic.storage.width}
                    height={treatmentSchematic.storage.height}
                    sizes="144px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-center text-sm font-bold text-[#0b1b3d]">
                  {treatmentSchematic.storage.label}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {[...treatmentSchematic.row1, ...treatmentSchematic.row2].map(
                (item) => (
                  <div key={item.id} className="flex flex-col items-center">
                    <div className="flex h-24 w-full items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={item.width}
                        height={item.height}
                        sizes="110px"
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <p className="mt-2 text-center text-xs font-bold text-[#0b1b3d] sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SF6 Reuse & Regeneration Equipment */}
      <section
        id="equipment-lineup"
        className="scroll-mt-36 border-b border-slate-200 bg-[#f4f7fa] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <h2 className="text-2xl font-black tracking-tight text-[#071b3d] sm:text-3xl">
              SF6 Reuse &amp; Regeneration Equipment
            </h2>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter SF6 treatment equipment by configuration"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <SlidersHorizontal size={13} />
                Type:
              </span>
              {tagFilters.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={selectedTag === tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedTag === tag
                      ? "border-[#003a79] bg-[#003a79] text-white shadow-xs"
                      : "border-slate-300 bg-white text-slate-700 hover:border-[#003a79] hover:text-[#003a79]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleEquipment.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >
                <Link
                  href={item.href}
                  className="relative flex aspect-[597/192] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-white p-5"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    data-image-name={item.title}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    sizes="(min-width:768px) 46vw, 100vw"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold text-[#003a79]">
                    {item.tag}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col border-t border-slate-100 p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold leading-snug text-[#071b3d]">
                    <Link
                      href={item.href}
                      className="transition hover:text-[#003a79] hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-end border-t border-slate-100 pt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#003a79] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#002554]"
                    >
                      View Details
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Products Specifications Comparison */}
      <section
        id="equipment-comparison"
        className="scroll-mt-36 border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-black tracking-tight text-[#071b3d] sm:text-3xl">
              Products Specifications Comparison
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003a79] hover:text-[#00a6df]"
            >
              Browse Full Product Catalog
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgba(7,27,61,0.06)]">
            <div className="h-1 w-full bg-gradient-to-r from-[#071b3d] via-[#003a79] to-[#00a6df]" />
            <div className="overflow-x-auto">
              <table
                className="w-full min-w-[960px] border-collapse text-left text-[13px]"
                onMouseLeave={() => setHoveredCol(null)}
              >
                <thead>
                  <tr className="border-b border-slate-200 bg-gradient-to-b from-[#071b3d] to-[#0b2754] text-white">
                    <th
                      scope="col"
                      className="sticky left-0 z-20 w-[230px] border-r border-white/15 bg-[#071b3d] px-5 py-4 align-bottom text-xs font-extrabold tracking-wide text-slate-200 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.28)]"
                    >
                      Specification / Parameter
                    </th>
                    {treatmentComparisonModels.map((col, colIdx) => {
                      const isColActive = hoveredCol === colIdx;
                      return (
                        <th
                          key={col.id}
                          scope="col"
                          onMouseEnter={() => setHoveredCol(colIdx)}
                          className={`min-w-[180px] border-r border-white/10 px-4 py-4 align-top transition-colors last:border-r-0 ${
                            isColActive ? "bg-[#0e356d]" : ""
                          }`}
                        >
                          <div className="flex flex-col items-start gap-1.5">
                            <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200">
                              {col.category}
                            </span>
                            <span className="text-base font-black tracking-tight text-white">
                              {col.model}
                            </span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {treatmentComparisonRows.map((row, rowIdx) => {
                    const isEven = rowIdx % 2 === 1;
                    const baseRowBg = isEven ? "bg-[#f8fafc]" : "bg-white";
                    return (
                      <tr
                        key={row.specification}
                        className={`${baseRowBg} group/row transition-colors hover:bg-sky-50/40`}
                      >
                        <th
                          scope="row"
                          className={`sticky left-0 z-10 border-r border-slate-200/90 px-5 py-3.5 align-top text-xs font-bold leading-5 text-[#071b3d] shadow-[4px_0_10px_-6px_rgba(7,27,61,0.12)] transition-colors group-hover/row:bg-sky-50/70 ${baseRowBg}`}
                        >
                          {row.specification}
                        </th>
                        {row.values.map((val, colIdx) => {
                          const isPlaceholder = val === "—";
                          const isColActive = hoveredCol === colIdx;
                          return (
                            <td
                              key={`${row.specification}-${treatmentComparisonModels[colIdx].id}`}
                              onMouseEnter={() => setHoveredCol(colIdx)}
                              className={`border-r border-slate-200/60 px-4 py-3.5 align-top text-xs leading-5 transition-colors last:border-r-0 ${
                                isColActive ? "bg-sky-50/60" : ""
                              } ${
                                isPlaceholder
                                  ? "text-slate-400"
                                  : "text-slate-700"
                              }`}
                            >
                              {val}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="relative overflow-hidden bg-[#071a38] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/pics/solutions/underground-gis/underground-substation-solution-banner.webp"
            alt=""
            width={1920}
            height={800}
            sizes="100vw"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061836]/92 via-[#092147]/85 to-[#061836]/92" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {treatmentWhyChooseUs.title}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-200 sm:text-[15px]">
              {treatmentWhyChooseUs.lead}
            </p>
          </div>

          <div className="space-y-7 lg:col-span-7">
            {treatmentWhyChooseUs.items.map((item) => (
              <div key={item.number} className="flex items-start gap-3.5">
                <CheckCircle2
                  size={20}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-slate-200"
                />
                <div>
                  <h3 className="text-base font-bold leading-snug text-white">
                    {item.number} {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Find the Right SF6 Solution for Your Project */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#071b3d] sm:text-4xl">
              {treatmentProjectCta.title}
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:text-[15px]">
              {treatmentProjectCta.description}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {treatmentProjectCta.audienceNote}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-[#071936] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0e2d5e]"
          >
            {treatmentProjectCta.buttonLabel}
          </Link>
        </div>
      </section>
    </div>
  );
}
