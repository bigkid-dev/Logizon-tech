import Link from "next/link";
import { ArrowRight, WifiOff, ShieldCheck, Clock } from "lucide-react";
import ExamControlRoom from "./ExamControlRoom";

/**
 * Homepage hero. Logizon leads, ExamSling is the proof.
 * Static by design — no client JS needed above the fold.
 */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFBFF] via-white to-white pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6C5CE7]/10 via-[#6C5CE7]/5 to-[#FBBF24]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Building from Lagos, Nigeria
          </span>

          <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1E1B4B] sm:text-5xl lg:text-[56px]">
            Software built in Nigeria, for how Africa{" "}
            <span className="brush-highlight">actually works</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Logizon Technologies is a product company. We build and run our own
            software — starting with{" "}
            <strong className="font-semibold text-[#1E1B4B]">ExamSling</strong>,
            the system schools use to run exams, classrooms, attendance and
            accounts, entirely on their own network.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/products/examsling"
              className="group inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-[#5A45E4] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
            >
              Explore ExamSling
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6C5CE7] hover:text-[#6C5CE7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
            >
              Talk to us
            </Link>
          </div>

          {/* Proof points */}
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-600">
            {[
              { icon: WifiOff, label: "Runs on your own network" },
              { icon: ShieldCheck, label: "Teacher-approved AI marking" },
              { icon: Clock, label: "Exams, bursary, attendance" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-[#6C5CE7]" />
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Product frame */}
        <div className="lg:col-span-6">
          <ExamControlRoom />
        </div>
      </div>
    </section>
  );
}
