import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#f7f8f9] text-[12px] text-gray-600">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center lg:px-5">
        <p>
          <span className="font-bold text-gray-900">SF6Couplings.com</span>{" "}
          <span>&copy; 2026 SF6 Gas Handling &amp; GIS Fittings.</span>
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/know-how"
            className="font-medium text-[#006837] hover:underline"
          >
            Know-How
          </Link>
          <Link
            href="/match-by-photo"
            className="font-medium text-[#006837] hover:underline"
          >
            Engineering Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
