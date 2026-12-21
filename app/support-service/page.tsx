import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Headphones, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_ORG_ID, buildBreadcrumbList } from "@/lib/structured-data";
import { fieldExperiencePhotos } from "@/data/field-experience";

export const metadata: Metadata = {
  title: `SF6 Gas Services & Technical Support | ${siteConfig.site_name}`,
  description: "On-site SF6 recovery, evacuation, gas testing, refilling, purification, equipment rental, monitoring integration, calibration and technical support.",
  alternates: { canonical: `${siteConfig.site_domain}/support-service` },
  openGraph: { title: `SF6 Gas Services & Technical Support | ${siteConfig.site_name}`, description: "Field-proven SF6 lifecycle services, equipment support and customized engineering.", images: [{ url: fieldExperiencePhotos[0].src, width: 1000, height: 750, alt: fieldExperiencePhotos[0].alt }] },
};

const serviceFinder = [
  ["Purify & Reclaim Gas for SF6 Reuse", "sf6-gas-purification-reuse-service.webp", "#gas-purification"],
  ["Technical Assistance", "sf6-technical-assistance.webp", "#maintenance-training"],
  ["Integrate a Monitoring System", "sf6-monitoring-system-integration.webp", "#monitoring-integration"],
  ["Rent Equipment", "sf6-equipment-rental.webp", "#equipment-rental"],
  ["OEM Custom Engineering", "sf6-oem-custom-engineering.webp", "#oem-engineering"],
  ["Calibrate or Repair an Instrument", "sf6-instrument-calibration-repair.webp", "#maintenance-training"],
];

const capabilities = [
  { id: "onsite-services", number: "01", title: "On-Site SF6 Gas Services", subtitle: "Gas Handling & Field Maintenance", tags: "Gas Recovery · Evacuation · Testing · Refilling", copy: "Gas handling is an important part of GIS installation, maintenance and decommissioning. We support on-site recovery, evacuation, gas testing and refilling with equipment selected for the switchgear condition, site requirements and project location." },
  { id: "equipment-rental", number: "02", title: "Equipment Rental & Field Support", subtitle: "Short-Term Equipment Rental", tags: "Rental · Operating Guidance · Field Support", copy: "Short-term testing, maintenance and inspection projects do not always require additional equipment purchases. We offer selected gas detection and handling instruments with application guidance and technical support." },
  { id: "monitoring-integration", number: "03", title: "Monitoring System Integration", subtitle: "Sensor Design & Monitor Integration", tags: "Online Monitoring · Integration · Commissioning", copy: "Online monitoring systems measure gas concentration, pressure, moisture and other parameters in GIS and industrial facilities. Services cover system design, installation, commissioning, troubleshooting and calibration." },
  { id: "gas-purification", number: "04", title: "Gas Purification & Reuse", subtitle: "Gas Treatment for SF6 Reuse", tags: "Reclamation · Purification · Reconditioning · Reuse", copy: "Recovered SF6 may require assessment and treatment before reuse. We provide equipment and technical solutions for gas analysis, purification and reconditioning to reduce new gas purchases and disposal costs." },
  { id: "oem-engineering", number: "05", title: "OEM Manufacturing & Customization", subtitle: "OEM & Private-Label Production", tags: "Private Label · Product Customization", copy: "As a manufacturer of SF6 gas-handling equipment and monitoring instruments, we provide OEM production, private labeling and customized measurement ranges, sensor modules, interfaces, industrial design and branding." },
  { id: "maintenance-training", number: "06", title: "Maintenance & Training", subtitle: "After-Sales Technical Support", tags: "Technical Assistance · Repair · Operator Training", copy: "After-sales services cover calibration, troubleshooting, maintenance and repair for supported gas detection and handling equipment. Technical assistance and operator training support safe operation and routine maintenance." },
];

const process = [
  ["01", "SF6 Service Consultation", "sf6-service-consultation.webp", "Share your equipment type, site location, service requirements and schedule so we can tailor the project."],
  ["02", "Field Survey", "sf6-field-survey.webp", "We review equipment conditions, gas connections, site access and working space to identify preparations."],
  ["03", "Service Preparation", "sf6-service-preparation.webp", "Gas-handling equipment, cylinders, hoses and test instruments are selected and checked for field conditions."],
  ["04", "SF6 Gas Handling", "sf6-gas-handling.webp", "Technicians recover gas, evacuate the compartment and refill it to the specified operating pressure."],
  ["05", "Verification & Reporting", "sf6-verification-reporting.webp", "Final pressure, gas quality and leak checks are completed and documented for project handover."],
];

export default function SupportServicePage() {
  return <main className="bg-white text-slate-800">
    <JsonLd
      id="service-schema"
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${siteConfig.site_domain}/support-service#service`,
            name: "SF6 Gas Services & Technical Support",
            provider: { "@id": SITE_ORG_ID },
            areaServed: "Worldwide",
            serviceType: capabilities.map((item) => item.title),
            url: `${siteConfig.site_domain}/support-service`,
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Support & Service", path: "/support-service" },
          ]),
        ],
      }}
    />

    <section className="relative overflow-hidden bg-[#031b3b] text-white">
      <Image src={fieldExperiencePhotos[0].src} alt={fieldExperiencePhotos[0].alt} data-image-name={fieldExperiencePhotos[0].title} width={1000} height={750} loading="eager" preload sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031b3b] via-[#031b3b]/90 to-[#031b3b]/35" />
      <div className="relative mx-auto grid min-h-[520px] max-w-[1600px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:px-10">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Lifecycle Field Support</p><h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Gas Services &amp;<br/>Technical Support</h1><p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">From on-site SF6 recovery and gas testing to monitoring systems, equipment rental and calibration, we support gas handling, analysis and instrument maintenance for power and industrial applications.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="#service-finder" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#031b3b]">Find the Right Service <ArrowRight size={17}/></Link><Link href="/contact" className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold">Talk to an Engineer</Link></div></div>
        <div id="service-finder" className="grid grid-cols-2 gap-3 rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-3 sm:p-5">{serviceFinder.map(([title, image, href]) => <a key={title} href={href} className="group flex min-h-40 flex-col rounded-2xl bg-white p-4 text-[#072654] shadow-lg transition hover:-translate-y-1"><div className="relative h-16 w-16"><Image src={`/pics/support-service/service-finder/${image}`} alt="" width={64} height={64} sizes="64px" className="h-full w-full object-contain" /></div><h2 className="mt-3 text-sm font-bold leading-snug">{title}</h2><ChevronRight size={16} className="mt-auto self-end text-[#00a6df] transition group-hover:translate-x-1" /></a>)}</div>
      </div>
    </section>

    <section className="bg-[#f4f7fa] py-16 sm:py-20"><div className="mx-auto max-w-[1500px] px-5 sm:px-8"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">Service Capabilities</p><h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">Technical Support Across the SF6 Lifecycle</h2><p className="mt-4 leading-7 text-slate-600">From urgent field work to long-term system integration, our teams match equipment, engineering and service resources to your actual operating conditions.</p></div><div className="mt-10 grid gap-5 lg:grid-cols-2">{capabilities.map((item) => <article id={item.id} key={item.number} className="scroll-mt-44 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition target:border-[#00a6df] target:ring-2 target:ring-[#00a6df]/35 sm:p-8"><div className="flex items-start gap-5"><span className="text-3xl font-black text-cyan-400">{item.number}</span><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#47739e]">{item.subtitle}</p><h3 className="mt-2 text-2xl font-black text-[#062a5b]">{item.title}</h3><p className="mt-4 leading-7 text-slate-600">{item.copy}</p><p className="mt-5 border-t border-slate-100 pt-4 text-sm font-bold text-[#005792]">{item.tags}</p></div></div></article>)}</div></div></section>

    <section className="py-16 sm:py-20"><div className="mx-auto max-w-[1600px] px-5 sm:px-8"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">How We Work</p><h2 className="mt-3 text-3xl font-black text-[#071b3d] sm:text-4xl">A Controlled Service Process</h2></div><div className="mt-11 grid gap-5 md:grid-cols-2 xl:grid-cols-5">{process.map(([step, title, image, copy]) => <article key={step} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="relative aspect-square overflow-hidden bg-slate-50"><Image src={`/pics/support-service/process/${image}`} alt={title} width={720} height={720} sizes="(min-width:1280px) 20vw, (min-width:768px) 50vw, 100vw" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#003a79] text-xs font-black text-white">{step}</span></div><div className="p-5"><h3 className="text-lg font-black text-[#072654]">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p></div></article>)}</div></div></section>

    <section className="bg-[#071b3d] py-16 text-white sm:py-20"><div className="mx-auto max-w-[1600px] px-5 sm:px-8"><div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">Field Experience</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Proven in Real Operating Environments</h2></div><p className="max-w-xl text-sm leading-6 text-blue-100">Field service experience across substations, GIS installations, gas recovery projects and equipment commissioning.</p></div><div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">{fieldExperiencePhotos.map((photo, index) => <div key={photo.id} className={`relative overflow-hidden rounded-xl bg-slate-800 ${index === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-[4/3]"}`}><Image src={photo.src} alt={photo.alt} data-image-name={photo.title} width={1000} height={750} sizes={index === 0 ? "(min-width:1024px) 40vw, 66vw" : "(min-width:1024px) 20vw, 50vw"} className="h-full w-full object-cover transition duration-500 hover:scale-105" /></div>)}</div></div></section>

    <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20"><div className="grid overflow-hidden rounded-3xl bg-[#eaf5fb] lg:grid-cols-[1fr_auto]"><div className="p-8 sm:p-12"><span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#003a79]"><Headphones size={24}/></span><h2 className="mt-5 text-3xl font-black text-[#071b3d]">Plan Your Next SF6 Service Project</h2><p className="mt-4 max-w-2xl leading-7 text-slate-600">Tell us your equipment type, site location, project schedule and required service. Our engineers will recommend the appropriate process and resources.</p><div className="mt-6 flex flex-wrap gap-5 text-sm font-bold text-[#003a79]"><a href={`tel:${siteConfig.contact.phone}`} className="inline-flex items-center gap-2"><Phone size={16}/>{siteConfig.contact.phone}</a><a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2"><Mail size={16}/>{siteConfig.contact.email}</a></div></div><div className="flex items-center bg-[#003a79] p-8 sm:p-12"><Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#003a79]">Request Service Support <ArrowRight size={18}/></Link></div></div></section>
  </main>;
}
