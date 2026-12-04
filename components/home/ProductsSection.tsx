import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/content";
import SectionDecor from "../ui/SectionDecor";

const statusStyles: Record<string, string> = {
  Live: "bg-emerald-50 text-emerald-700",
  "In Beta": "bg-amber-50 text-amber-700",
  "In Development": "bg-slate-100 text-slate-600",
};

/** The wider Logizon portfolio, with ExamSling given the lead card. */
export default function ProductsSection() {
  const [lead, ...rest] = products;

  return (
    <section id="products" className="relative bg-white py-20 md:py-28 overflow-hidden">
      <SectionDecor variant="alt" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[42px]">
            One company, several{" "}
            <span className="brush-highlight">products</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            ExamSling is where most of our attention goes. These are the other
            things Logizon is building — and the ones still in the workshop.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Lead card: ExamSling */}
          <article className="relative overflow-hidden rounded-3xl bg-[#1E1B4B] p-8 text-white shadow-xl shadow-indigo-200/50 lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#6C5CE7]/40 blur-3xl"
            />

            <div className="relative max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-100">
                  {lead.division}
                </span>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] font-bold text-emerald-300">
                  {lead.status}
                </span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-extrabold tracking-tight">
                {lead.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-indigo-100">
                {lead.description}
              </p>
            </div>

            <Link
              href="/products/examsling"
              className="relative mt-8 inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] transition-all hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:mt-0"
            >
              Explore ExamSling
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Remaining products */}
          {rest.map((product) => {
            const card = (
              <>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                    style={{ background: product.accentBg, color: product.accent }}
                  >
                    {product.division}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      statusStyles[product.status]
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                <h3 className="font-display mt-5 flex items-center gap-1.5 text-xl font-bold text-[#1E1B4B]">
                  {product.name}
                  {product.href && (
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6C5CE7]" />
                  )}
                </h3>

                <p className="mt-1 text-sm font-medium text-slate-500">
                  {product.headline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </>
            );

            const className =
              "group block rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/30 hover:shadow-xl hover:shadow-indigo-100/60";

            return product.href ? (
              <a
                key={product.slug}
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {card}
              </a>
            ) : (
              <div key={product.slug} className={className}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
