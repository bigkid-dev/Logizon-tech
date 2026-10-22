import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Hammer, HeartHandshake } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Logizon Technologies is a Nigerian product company building software that works in the conditions it is actually used in — starting with ExamSling.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Compass,
    title: "Build for the conditions, not the brochure",
    body: "Power cuts, patchy networks and shared machines are not edge cases here — they are Tuesday. Our software assumes them and keeps working anyway.",
  },
  {
    icon: Hammer,
    title: "We run what we build",
    body: "Logizon is a product company before it is an agency. We ship our own software, support it in the field, and fix what breaks. That feedback loop is the product.",
  },
  {
    icon: HeartHandshake,
    title: "A person always has the last word",
    body: "We use AI where it genuinely saves hours — grading theory answers, converting past papers into question banks. It never gets the final say. A teacher's override always wins.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Who we are"
        title="A Nigerian product company"
        highlight="product company"
        intro={company.summary}
      />

      {/* Story */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="space-y-6 text-base leading-relaxed text-slate-600">
            <p>
              Logizon Technologies builds software from{" "}
              {company.location}. We are a product company: we design, build,
              ship and support our own applications rather than handing them off
              at launch.
            </p>
            <p>
              Our flagship is{" "}
              <Link
                href="/products/examsling"
                className="font-semibold text-[#6C5CE7] underline decoration-[#6C5CE7]/30 underline-offset-4 hover:decoration-[#6C5CE7]"
              >
                ExamSling
              </Link>
              , a computer-based testing platform for schools. It came out of a
              simple observation: most exam software assumes a stable internet
              connection, and most Nigerian schools cannot assume one. So
              ExamSling runs the entire exam over the school&apos;s own network.
              Nothing about exam day depends on a line that might not be there.
            </p>
            <p>
              The same thinking runs through the rest of what we build — payment
              infrastructure, identity and licensing, custom products for other
              companies. Software that keeps working when the conditions are not
              ideal, because the conditions are rarely ideal.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-[#FAFBFF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[42px]">
              How we <span className="brush-highlight">work</span>
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-3xl border border-slate-200/80 bg-white p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#6C5CE7]">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-[#1E1B4B]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Want to work with us?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Whether you run a school looking at ExamSling or a business with a
            product to build, start with a conversation.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-[#5A45E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
