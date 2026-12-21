import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.png";
import { siteConfig } from "@/site.config";

const columns = [
  {
    title: "Our Offer",
    links: [
      ["Products", "/products"],
      ["Solutions", "/solutions"],
      ["Support & Service", "/support-service"],
      ["Knowledge", "/posts"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Underground GIS", "/solutions/underground-gis"],
      ["Offshore Substations", "/solutions/offshore-substations"],
      ["Cold-Climate Substations", "/solutions/cold-climate-substations"],
      ["SF6 Cylinder Storage", "/solutions/sf6-cylinder-storage"],
      ["Hydropower Substations", "/solutions/hydropower-substations"],
      ["Specialized Applications", "/solutions/specialized-applications"],
    ],
  },
  {
    title: "About Us",
    links: [
      ["Company", "/about"],
      ["SF6 Calculator", "/sf6-calculator"],
      ["Contact Us", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-8 pt-14">
      <div className="mx-auto max-w-[1600px] px-6">
        <div className="grid grid-cols-2 gap-8 pb-12 md:grid-cols-5">
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-sm font-extrabold tracking-tight text-[#071b3d]">
                {column.title}
              </h4>
              <ul className="space-y-2.5 text-sm font-bold text-[#003a79]">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="transition-colors hover:text-[#00a6df] hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <h4 className="mb-4 text-sm font-extrabold tracking-tight text-[#071b3d]">
              Contact
            </h4>
            <div className="space-y-1.5 text-sm leading-relaxed text-slate-600">
              <p className="font-bold text-[#071b3d]">{siteConfig.brand.legalName}</p>
              <p>{siteConfig.contact.address}</p>
              <p className="pt-1 font-medium">Tel.: {siteConfig.contact.phone}</p>
              <p className="font-medium">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all font-bold text-[#003a79] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>
          <div
            id="footer-inquiry"
            className="col-span-2 rounded-2xl border border-blue-200 bg-slate-50 p-5 md:col-span-1"
          >
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#002c6c]">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Direct Inquiry
            </div>
            <h4 className="font-bold text-[#002c6c]">Need Information?</h4>
            <form method="POST" action="/api/inquiry" className="mt-3 space-y-2">
              <input type="hidden" name="success_path" value="/inquiry/success" />
              <input type="hidden" name="failure_path" value="/contact" />
              <input
                id="footer-inquiry-name"
                required
                name="name"
                type="text"
                autoComplete="name"
                aria-label="Your Name"
                placeholder="Your Name *"
                className="w-full rounded-full border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#002c6c]"
              />
              <input
                id="footer-inquiry-email"
                required
                type="email"
                name="email"
                autoComplete="email"
                aria-label="Work Email"
                placeholder="Work Email *"
                className="w-full rounded-full border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#002c6c]"
              />
              <textarea
                id="footer-inquiry-content"
                required
                name="content"
                aria-label="Your Inquiry"
                rows={2}
                placeholder="Your Inquiry *"
                className="w-full resize-none rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#002c6c]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#002c6c] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0f4c81]"
              >
                Request Quote →
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs font-semibold text-slate-500 sm:flex-row">
          <div className="flex items-center gap-4">
            <Image
              src={Logo}
              alt={`${siteConfig.site_name} logo`}
              data-no-hover-name="true"
              width={228}
              height={180}
              className="aspect-[228/180] h-10 w-[51px] shrink-0 object-contain"
            />
            <p>© 2026 {siteConfig.footer.copyrightName}</p>
          </div>
          <div className="flex gap-5">
            <Link href="/about" className="transition-colors hover:text-[#003a79]">
              Privacy Notice
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#003a79]">
              Legal Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
