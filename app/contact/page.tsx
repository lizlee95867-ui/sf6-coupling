import Image from "next/image";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_ORG_ID, buildBreadcrumbList } from "@/lib/structured-data";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "@/app/products/product-single-types";
import { ContactInquiryForm } from "./contact-inquiry-form";

const productCategories = Array.from(
  new Set((productData as ProductSingle[]).map((product) => product.category))
);

const COMPANY_ADDRESS =
  "No 101, Yulan street, High tech development Zone, Zhengzhou, 450001, Henan, China";

const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/place/%E6%B2%B3%E5%8D%97%E7%9C%81%E6%97%A5%E7%AB%8B%E4%BF%A1%E5%85%AC%E5%8F%B8/@34.8045296,113.5332887,17z/data=!4m14!1m7!3m6!1s0x35d77b116d9739ed:0xc62173c1e443572d!2z6YOR5bee5aSn5a2m!8m2!3d34.808071!4d113.53581!16zL20vMDNwd3I2!3m5!1s0x35d77b02a800f675:0xa28aff5aef8e8f71!8m2!3d34.8034!4d113.5364!16s%2Fg%2F11q42ynk0c?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=34.8034,113.5364";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=34.8034,113.5364&hl=en&z=16&output=embed";

export const metadata: Metadata = {
  title: `Contact ${siteConfig.brand.legalName} | SF6 Gas Equipment Manufacturer`,
  description:
    "Get in touch with our sales and technical team for SF6 gas handling equipment, spare parts, or project inquiries.",
  keywords: [
    `contact ${siteConfig.brand.legalName}`,
    "SF6 gas equipment",
    "SF6 gas solutions",
    "contact form",
    "spare parts",
    "SF6 gas experts",
  ],
  alternates: {
    canonical: `${siteConfig.site_domain}/contact`,
  },
  openGraph: {
    type: "website",
    title: `Contact ${siteConfig.brand.legalName} | SF6 Gas Equipment Manufacturer`,
    description:
      "Get in touch with our sales and technical team for SF6 gas handling equipment, spare parts, or project inquiries.",
    images: [
      {
        url: "/pics/contact/contact-us-banner.webp",
        width: 1000,
        height: 345,
        alt: `Contact ${siteConfig.brand.legalName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${siteConfig.brand.legalName} | SF6 Gas Equipment Manufacturer`,
    description:
      "Get in touch with our sales and technical team for SF6 gas handling equipment, spare parts, or project inquiries.",
    images: ["/pics/contact/contact-us-banner.webp"],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ message?: string }>;
}) {
  const initialMessage = (await searchParams)?.message ?? "";

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <JsonLd
        id="contact-schema"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": `${siteConfig.site_domain}/contact#webpage`,
              name: `Contact ${siteConfig.brand.legalName}`,
              description:
                "Get in touch with our sales and technical team for SF6 gas handling equipment, spare parts, or project inquiries.",
              url: `${siteConfig.site_domain}/contact`,
              mainEntity: { "@id": SITE_ORG_ID },
            },
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]),
          ],
        }}
      />

      {/* Banner Section */}
      <section className="mx-auto max-w-[1540px] px-5 pt-6 sm:px-8 lg:pt-9">
        <div className="relative aspect-[1000/345] overflow-hidden rounded-sm bg-slate-100 shadow-sm">
          <Image
            src="/pics/contact/contact-us-banner.webp"
            alt={`${siteConfig.brand.legalName} SF6 gas equipment manufacturing facility and service team`}
            data-image-name="Contact Us Banner"
            width={1000}
            height={345}
            loading="eager"
            preload
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </section>

      {/* Title Strip */}
      <section className="mt-6 border-y border-slate-200/80 bg-[#f4f6f9] py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0d1f3c] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2.5 text-sm leading-6 text-slate-600">
            Get in touch with our sales and technical team for SF6 gas handling
            equipment, spare parts, or project inquiries.
          </p>
        </div>
      </section>

      {/* Main 2-Column Inquiry & Direct Contacts */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-0 lg:px-8">
          {/* Left: Send an Inquiry Form */}
          <div className="lg:col-span-7 lg:border-r lg:border-slate-200 lg:pr-12">
            <h2 className="border-b border-slate-200 pb-3.5 text-xl font-bold text-[#0d1f3c]">
              Send an Inquiry
            </h2>
            <ContactInquiryForm
              legalName={siteConfig.brand.legalName}
              referer={`${siteConfig.site_domain}/contact`}
              categories={productCategories}
              initialMessage={initialMessage}
            />
          </div>

          {/* Right: Direct Contact Info */}
          <aside className="space-y-9 lg:col-span-5 lg:pl-12">
            <div>
              <h2 className="text-base font-bold text-[#0d1f3c]">
                Sales &amp; Technical Inquiries
              </h2>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-semibold text-[#0d1f3c] hover:text-[#003a79] hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  Phone / WhatsApp:{" "}
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="font-semibold text-[#0d1f3c] hover:text-[#003a79] hover:underline"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0d1f3c]">
                Spare Parts &amp; After-Sales
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                For replacement hoses, DN20 couplings, filter cartridges, and
                equipment service, email{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#0d1f3c] hover:text-[#003a79] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                with your unit model.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0d1f3c]">
                Headquarter &amp; Manufacturing Factory
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {COMPANY_ADDRESS}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Our Location — Google Map */}
      <section className="border-t border-slate-200/80 bg-[#f4f6f9] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0d1f3c]">Our Location</h2>

          <div className="relative mt-5 overflow-hidden rounded-[4px] border border-slate-200 bg-white shadow-xs">
            <div className="relative h-[420px] w-full sm:h-[460px]">
              <iframe
                title="Company Location - Henan Relations Google Map"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              {/* Floating Company Location Card */}
              <div className="pointer-events-auto absolute left-4 top-4 z-10 max-w-[290px] rounded-[3px] border border-slate-200 bg-white p-4 shadow-md">
                <p className="text-xs font-bold text-[#0d1f3c]">
                  Company Location
                </p>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">
                  {COMPANY_ADDRESS}
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs font-bold text-[#0d1f3c]">
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#003a79] hover:underline"
                  >
                    Directions
                  </a>
                  <a
                    href={GOOGLE_MAPS_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#003a79] hover:underline"
                  >
                    View larger map
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
