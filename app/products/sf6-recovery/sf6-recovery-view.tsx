"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import {
  projectCtaSection,
  recoveryArchitecture,
  recoveryEquipmentCards,
  recoveryHero,
  specificationComparisonModels,
  specificationComparisonRows,
  whyChooseUsSection,
  type RecoveryEquipmentCard,
} from "./data";

const tagFilters: Array<"All" | RecoveryEquipmentCard["tag"]> = [
  "All",
  "Modular",
  "Mini",
  "Portable",
  "Compact",
  "Medium",
  "Large",
];

export function Sf6RecoveryView() {
  const [selectedTag, setSelectedTag] =
    useState<(typeof tagFilters)[number]>("All");
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const visibleEquipment =
    selectedTag === "All"
      ? recoveryEquipmentCards
      : recoveryEquipmentCards.filter((item) => item.tag === selectedTag);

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
              {recoveryHero.title}
            </h1>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-200 sm:text-[15px]">
              <p>{recoveryHero.paragraphs[0]}</p>
              <p>
                Applied across substations, manufacturing test bays, and{" "}
                <Link
                  href="/solutions/specialized-applications"
                  className="font-semibold text-cyan-300 underline decoration-cyan-300/50 underline-offset-4 transition hover:text-white"
                >
                  specialized applications
                </Link>
                , each unit is tailored to your project requirements.
                Furthermore, recovered SF6 gas can be filtered, analyzed, and
                prepared for SF6 gas reuse where it meets applicable quality
                standards, reducing gas loss and the need for clean SF6.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#equipment-lineup"
                className="inline-flex items-center gap-2 rounded-full bg-[#00a6df] px-6 py-3 text-sm font-bold text-[#051a3c] transition hover:bg-cyan-300"
              >
                Explore Service Equipment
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
                src={recoveryHero.image}
                alt={recoveryHero.imageAlt}
                data-image-name="SF6 Recovery & Purification Service Unit"
                width={recoveryHero.imageWidth}
                height={recoveryHero.imageHeight}
                loading="eager"
                preload
                sizes="(min-width:1024px) 42vw, 100vw"
                className="aspect-[1358/1159] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SF6 Recovery & Purification — 1:1 Schematic Diagram */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#071b3d] sm:text-3xl">
            SF6 Recovery &amp; Purification
          </h2>

          {/* Desktop 1:1 Exact Diagram Canvas */}
          <div className="relative mt-8 hidden aspect-[1200/540] w-full select-none lg:block">
            {/* Subtle centered industrial background watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[20%] inset-y-[12%] overflow-hidden opacity-[0.07]"
              style={{
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 78%)",
              }}
            >
              <Image
                src="/pics/solutions/underground-gis/underground-substation-solution-banner.webp"
                alt=""
                width={1920}
                height={800}
                sizes="60vw"
                className="h-full w-full object-cover grayscale"
              />
            </div>

            {/* Orthogonal Connector Lines & Junction Dots */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 540"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Left GIS -> SF6 Recovery Unit (solid dark navy) */}
              <path
                d="M 212 270 H 282 V 118 H 494"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <circle cx="494" cy="118" r="4.5" fill="#133154" />

              {/* Left GIS -> Oil-Free Compressor (dashed teal) */}
              <path
                d="M 282 270 V 412 H 334"
                stroke="#0f766e"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
              <circle cx="282" cy="270" r="4.5" fill="#0f766e" />
              <circle cx="334" cy="412" r="4.5" fill="#0f766e" />

              {/* Center SF6 Recovery Unit -> 3 Subsystems (navy T-rail + teal terminal dots) */}
              <path
                d="M 600 248 V 296"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <path
                d="M 405 328 V 296 H 795 V 328"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <path
                d="M 600 296 V 328"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <circle cx="600" cy="296" r="4.5" fill="#133154" />
              <circle cx="405" cy="328" r="4.5" fill="#0f766e" />
              <circle cx="600" cy="328" r="4.5" fill="#0f766e" />
              <circle cx="795" cy="328" r="4.5" fill="#0f766e" />

              {/* Right SF6 Recovery Unit -> SF6 Cylinder Storage (solid dark navy + teal stem) */}
              <path
                d="M 706 118 H 926 V 270"
                stroke="#133154"
                strokeWidth="1.8"
              />
              <circle cx="706" cy="118" r="4.5" fill="#133154" />

              {/* Right Filter -> SF6 Cylinder Storage (solid teal) */}
              <path
                d="M 858 412 H 926 V 270 H 980"
                stroke="#0f766e"
                strokeWidth="1.8"
              />
              <circle cx="858" cy="412" r="4.5" fill="#0f766e" />
              <circle cx="926" cy="270" r="4.5" fill="#0f766e" />
              <circle cx="980" cy="270" r="4.5" fill="#0f766e" />
            </svg>

            {/* Left Node: GIS Compartment (Circular photo centered at exact y=270, right edge x=212) */}
            <div className="absolute left-[10.33%] top-[50%] w-[14.67%] -translate-x-1/2 -translate-y-1/2">
              <div className="aspect-square w-full overflow-hidden rounded-full border-2 border-[#0b2545] bg-slate-100">
                <Image
                  src={recoveryArchitecture.source.image}
                  alt="GIS Compartment"
                  data-image-name="GIS Compartment"
                  width={recoveryArchitecture.source.imageWidth}
                  height={recoveryArchitecture.source.imageHeight}
                  sizes="180px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                GIS Compartment
              </p>
            </div>

            {/* Top Center Node: SF6 Recovery Unit (centered at x=600, proportional height) */}
            <div className="absolute left-[50%] top-[4%] h-[32.6%] w-[15.5%] -translate-x-1/2">
              <div className="flex h-full w-full items-center justify-center">
                <Image
                  src={recoveryArchitecture.coreUnit.image}
                  alt="SF6 Recovery Unit"
                  data-image-name="SF6 Recovery Unit"
                  width={recoveryArchitecture.coreUnit.imageWidth}
                  height={recoveryArchitecture.coreUnit.imageHeight}
                  sizes="190px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center text-base font-bold text-[#0b1b3d]">
                SF6 Recovery Unit
              </p>
            </div>

            {/* Bottom Center 1: Oil-Free Compressor (centered at x=405) */}
            <div className="absolute left-[33.75%] top-[63%] h-[24.2%] w-[13%] -translate-x-1/2">
              <div className="flex h-full w-full items-center justify-center">
                <Image
                  src={recoveryArchitecture.subsystems[0].image}
                  alt="Oil-Free Compressor"
                  data-image-name="Oil-Free Compressor"
                  width={recoveryArchitecture.subsystems[0].imageWidth}
                  height={recoveryArchitecture.subsystems[0].imageHeight}
                  sizes="150px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                Oil-Free Compressor
              </p>
            </div>

            {/* Bottom Center 2: Vacuum Pump (centered at x=600) */}
            <div className="absolute left-[50%] top-[63%] h-[24.2%] w-[14%] -translate-x-1/2">
              <div className="flex h-full w-full items-center justify-center py-2">
                <Image
                  src={recoveryArchitecture.subsystems[1].image}
                  alt="Vacuum Pump"
                  data-image-name="Vacuum Pump"
                  width={recoveryArchitecture.subsystems[1].imageWidth}
                  height={recoveryArchitecture.subsystems[1].imageHeight}
                  sizes="165px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                Vacuum Pump
              </p>
            </div>

            {/* Bottom Center 3: Filter (centered at x=795) */}
            <div className="absolute left-[66.25%] top-[63%] h-[24.2%] w-[11%] -translate-x-1/2">
              <div className="flex h-full w-full items-center justify-center">
                <Image
                  src={recoveryArchitecture.subsystems[2].image}
                  alt="Filter"
                  data-image-name="Filter"
                  width={recoveryArchitecture.subsystems[2].imageWidth}
                  height={recoveryArchitecture.subsystems[2].imageHeight}
                  sizes="120px"
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                Filter
              </p>
            </div>

            {/* Right Node: SF6 Cylinder Storage (centered at exact y=270, left edge x=980) */}
            <div className="absolute left-[89.5%] top-[50%] w-[15.67%] -translate-x-1/2 -translate-y-1/2">
              <div className="aspect-square w-full overflow-hidden rounded-xs bg-slate-100">
                <Image
                  src={recoveryArchitecture.storage.image}
                  alt="SF6 Cylinder Storage"
                  data-image-name="SF6 Cylinder Storage"
                  width={recoveryArchitecture.storage.imageWidth}
                  height={recoveryArchitecture.storage.imageHeight}
                  sizes="190px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-center text-sm font-bold text-[#0b1b3d]">
                SF6 Cylinder Storage
              </p>
            </div>
          </div>

          {/* Mobile & Tablet Clean Schematic Fallback (exact same 6 nodes & labels) */}
          <div className="mt-8 space-y-8 lg:hidden">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-[#0b2545] bg-slate-100">
                  <Image
                    src={recoveryArchitecture.source.image}
                    alt="GIS Compartment"
                    width={recoveryArchitecture.source.imageWidth}
                    height={recoveryArchitecture.source.imageHeight}
                    sizes="128px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-center text-sm font-bold text-[#0b1b3d]">
                  GIS Compartment
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex h-36 w-36 items-center justify-center">
                  <Image
                    src={recoveryArchitecture.coreUnit.image}
                    alt="SF6 Recovery Unit"
                    width={recoveryArchitecture.coreUnit.imageWidth}
                    height={recoveryArchitecture.coreUnit.imageHeight}
                    sizes="144px"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-bold text-[#0b1b3d]">
                  SF6 Recovery Unit
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="aspect-square w-36 overflow-hidden rounded-xs bg-slate-100">
                  <Image
                    src={recoveryArchitecture.storage.image}
                    alt="SF6 Cylinder Storage"
                    width={recoveryArchitecture.storage.imageWidth}
                    height={recoveryArchitecture.storage.imageHeight}
                    sizes="176px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-center text-sm font-bold text-[#0b1b3d]">
                  SF6 Cylinder Storage
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {recoveryArchitecture.subsystems.map((sub) => (
                <div key={sub.id} className="flex flex-col items-center">
                  <div className="flex h-24 w-full items-center justify-center">
                    <Image
                      src={sub.image}
                      alt={sub.title}
                      width={sub.imageWidth}
                      height={sub.imageHeight}
                      sizes="110px"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <p className="mt-2 text-center text-xs font-bold text-[#0b1b3d] sm:text-sm">
                    {sub.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SF6 Recovery Service Equipment Grid */}
      <section
        id="equipment-lineup"
        className="scroll-mt-36 border-b border-slate-200 bg-[#f4f7fa] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <h2 className="text-2xl font-black tracking-tight text-[#071b3d] sm:text-3xl">
              SF6 Recovery Service Equipment
            </h2>

            {/* Scale Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter SF6 recovery equipment by configuration"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <SlidersHorizontal size={13} />
                Scale:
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

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleEquipment.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >
                <Link
                  href={item.href}
                  className="relative flex aspect-[372/184] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-white p-5"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    data-image-name={item.title}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    sizes="(min-width:1024px) 30vw, (min-width:768px) 46vw, 100vw"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold text-[#003a79]">
                    {item.tag}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col border-t border-slate-100 p-5 sm:p-6">
                  <p className="text-xs font-bold text-[#00a6df]">
                    {item.highlightCapacity}
                  </p>
                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#071b3d]">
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

      {/* 4. Products Specifications Comparison Table */}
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
                className="w-full min-w-[1080px] border-collapse text-left text-[13px]"
                onMouseLeave={() => setHoveredCol(null)}
              >
                <thead>
                  <tr className="border-b border-slate-200 bg-gradient-to-b from-[#071b3d] to-[#0b2754] text-white">
                    <th
                      scope="col"
                      className="sticky left-0 z-20 w-[196px] border-r border-white/15 bg-[#071b3d] px-5 py-4 align-bottom text-xs font-extrabold tracking-wide text-slate-200 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.28)]"
                    >
                      Specification
                    </th>
                    {specificationComparisonModels.map((col, colIdx) => {
                      const isColActive = hoveredCol === colIdx;
                      return (
                        <th
                          key={col.id}
                          scope="col"
                          onMouseEnter={() => setHoveredCol(colIdx)}
                          className={`min-w-[148px] border-r border-white/10 px-4 py-4 align-top transition-colors last:border-r-0 ${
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
                  <tr className="group/row bg-[#f1f6fb] transition-colors hover:bg-sky-50/70">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-slate-200/90 bg-[#f1f6fb] px-5 py-3.5 align-top text-xs font-bold leading-5 text-[#071b3d] shadow-[4px_0_10px_-6px_rgba(7,27,61,0.12)] transition-colors group-hover/row:bg-sky-50/70"
                    >
                      Recovery Rate
                    </th>
                    {specificationComparisonModels.map((col, colIdx) => (
                      <td
                        key={`rate-${col.id}`}
                        onMouseEnter={() => setHoveredCol(colIdx)}
                        className={`border-r border-slate-200/60 px-4 py-3.5 align-top text-xs font-bold leading-5 text-[#003a79] transition-colors last:border-r-0 ${
                          hoveredCol === colIdx ? "bg-sky-100/60" : ""
                        }`}
                      >
                        {col.rate}
                      </td>
                    ))}
                  </tr>
                  {specificationComparisonRows.map((row, rowIdx) => {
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
                          const isPlaceholder = val === "—" || val === "/";
                          const isColActive = hoveredCol === colIdx;
                          const isWeightRow = row.specification === "Weight";
                          return (
                            <td
                              key={`${row.specification}-${specificationComparisonModels[colIdx].id}`}
                              onMouseEnter={() => setHoveredCol(colIdx)}
                              className={`whitespace-pre-line border-r border-slate-200/60 px-4 py-3.5 align-top text-xs leading-5 transition-colors last:border-r-0 ${
                                isColActive ? "bg-sky-50/60" : ""
                              } ${
                                isPlaceholder
                                  ? "text-slate-400"
                                  : isWeightRow
                                    ? "font-bold text-[#071b3d]"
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

      {/* 5. Why Choose Us — 1:1 Replica of 图3 */}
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
              {whyChooseUsSection.title}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-200 sm:text-[15px]">
              {whyChooseUsSection.lead}
            </p>
          </div>

          <div className="space-y-7 lg:col-span-7">
            {whyChooseUsSection.items.map((item) => (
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

      {/* 6. Find the Right SF6 Solution for Your Project — 1:1 Replica of 图2 */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#071b3d] sm:text-4xl">
              {projectCtaSection.title}
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:text-[15px]">
              {projectCtaSection.description}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {projectCtaSection.audienceNote}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-[#071936] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0e2d5e]"
          >
            {projectCtaSection.buttonLabel}
          </Link>
        </div>
      </section>
    </div>
  );
}
