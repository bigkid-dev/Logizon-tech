import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { examslingFeatures, flagship } from "@/lib/content";
import Icon, { type IconName } from "../ui/Icon";
import SectionDecor from "../ui/SectionDecor";

/** The ExamSling spotlight — the centrepiece of the homepage. */
export default function FlagshipSection() {
  return (
    <section id="examsling" className="relative bg-white py-20 md:py-28 overflow-hidden">
      <SectionDecor variant="alt" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#6C5CE7]">
            Our flagship product
          </span>

          <h2 className="font-display mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[44px]">
            ExamSling — {flagship.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            {flagship.description}
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {examslingFeatures.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/30 hover:shadow-xl hover:shadow-indigo-100/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#6C5CE7] transition-transform duration-200 group-hover:scale-105">
                <Icon name={feature.icon as IconName} className="h-6 w-6" />
              </div>

              <h3 className="font-display mt-5 text-lg font-bold text-[#1E1B4B]">
                {feature.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        {/* Section CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products/examsling"
            className="group inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-[#5A45E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
          >
            See everything ExamSling does
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] transition-all hover:-translate-y-0.5 hover:border-[#6C5CE7] hover:text-[#6C5CE7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
          >
            Book a demo for your school
          </Link>
        </div>
      </div>
    </section>
  );
}
