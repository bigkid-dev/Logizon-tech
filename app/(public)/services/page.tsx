import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Logizon builds software end to end — offline-first systems, mobile applications, applied AI, payments, and the deployment and support that keeps them running.",
  alternates: { canonical: "/services" },
};

const engagements = [
  {
    name: "Deploy ExamSling",
    body: "For schools. We install ExamSling on your network, brand it with your school's name and logo, import your students, and train your staff on running a sitting.",
    points: [
      "Setup on your own hardware",
      "Student and question-bank import",
      "Staff training and exam-day support",
      "Backups and ongoing maintenance",
    ],
    cta: { label: "Book a demo", href: "/contact" },
    featured: true,
  },
  {
    name: "Build a product with us",
    body: "For companies with something to build. We take a product from concept through to a shipped application and stay on to support it.",
    points: [
      "Discovery and technical scoping",
      "Design, build and release",
      "Web, mobile and desktop",
      "Support after launch",
    ],
    cta: { label: "Start a conversation", href: "/contact" },
    featured: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="How we can help"
        title="Services"
        highlight="Services"
        intro="Two ways to work with Logizon: put our software in your school, or have us build yours."
      />

      {/* Engagements */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {engagements.map((e) => (
              <article
                key={e.name}
                className={`flex flex-col rounded-3xl border p-8 ${
                  e.featured
                    ? "border-[#6C5CE7]/30 bg-[#FAFBFF] shadow-xl shadow-indigo-100/60"
                    : "border-slate-200/80 bg-white"
                }`}
              >
                {e.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-[#EDE9FE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6C5CE7]">
                    Most requested
                  </span>
                )}

                <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  {e.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {e.body}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {e.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C5CE7]"
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={e.cta.href}
                  className={`group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7] ${
                    e.featured
                      ? "bg-[#6C5CE7] text-white shadow-lg shadow-indigo-200 hover:bg-[#5A45E4]"
                      : "border border-slate-300 bg-white text-[#1E1B4B] hover:border-[#6C5CE7] hover:text-[#6C5CE7]"
                  }`}
                >
                  {e.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
            Pricing depends on student numbers and how your deployment is set
            up. Get in touch and we will quote properly rather than guess.
          </p>
        </div>
      </section>

      <CapabilitiesSection />
    </div>
  );
}
