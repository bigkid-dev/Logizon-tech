import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { company } from "@/lib/content";

/** Closing call to action. Replaces the old newsletter banner. */
export default function CtaSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#6C5CE7] to-[#4B3BD4] px-8 py-14 text-white shadow-2xl shadow-indigo-200/60 sm:px-12 md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-indigo-900/30 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Bring ExamSling to your school
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-indigo-100">
              Tell us how many students sit your exams and how your hall is set
              up. We will walk you through a live demo and what a deployment
              looks like.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4" />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
