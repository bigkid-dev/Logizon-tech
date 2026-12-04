import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { BrandLogo } from "./ui/DecorativeElements";
import { company, products } from "@/lib/content";

const columns = [
  {
    heading: "Products",
    links: [
      { label: "ExamSling", href: "/products/examsling" },
      { label: "All products", href: "/products" },
      ...products
        .filter((p) => p.href)
        .map((p) => ({ label: p.name, href: p.href! })),
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Notes", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "For schools",
    links: [
      { label: "Book a demo", href: "/contact" },
      { label: "How ExamSling works", href: "/products/examsling" },
      { label: "Client portal", href: "/portal-login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white pt-16 pb-10 text-sm text-slate-600">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-100 pb-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandLogo className="h-8 w-8" />
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#1E1B4B]">
                Logizon
              </span>
            </Link>

            <p className="max-w-sm leading-relaxed text-slate-600">
              {company.tagline} A Nigerian product company — makers of{" "}
              <Link
                href="/products/examsling"
                className="font-semibold text-[#1E1B4B] hover:text-[#6C5CE7]"
              >
                ExamSling
              </Link>
              .
            </p>

            <ul className="space-y-2.5 text-slate-600">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-[#6C5CE7]"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                {company.location}
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="mb-4 text-sm font-bold tracking-wide text-[#1E1B4B]">
                {col.heading}
              </h2>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={`${col.heading}-${l.label}`}>
                    {l.href.startsWith("http") ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#6C5CE7]"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="transition-colors hover:text-[#6C5CE7]"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/products/examsling/privacy"
              className="transition-colors hover:text-[#6C5CE7]"
            >
              Privacy policy
            </Link>
            <span>Built in {company.location}.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
