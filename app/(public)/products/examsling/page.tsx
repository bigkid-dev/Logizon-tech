import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  WifiOff,
  Sparkles,
  Radio,
  Save,
  Users,
  Smartphone,
  FileSpreadsheet,
  DatabaseBackup,
  Palette,
  ClipboardList,
  BookOpen,
  GraduationCap,
  Presentation,
  Fingerprint,
  Wallet,
} from "lucide-react";
import ExamControlRoom from "@/components/home/ExamControlRoom";

export const metadata: Metadata = {
  title: "ExamSling — The system your school runs on",
  description:
    "Exams and AI-assisted marking, question bank, report cards, classroom and syllabus, fingerprint attendance, full bursary and a parent app — one application running on your school's own network.",
  alternates: { canonical: "/products/examsling" },
};

const pillars = [
  {
    icon: WifiOff,
    title: "Exam day does not need the internet",
    body: "Students connect to the school's own network. The exam server runs on a machine in the building, so a dropped line or an expired data plan changes nothing about whether the exam goes ahead.",
  },
  {
    icon: Sparkles,
    title: "Theory marked against your marking guide",
    body: "Teachers write the model steps, final answer and rubric when they add the question. Theory answers are graded against exactly that, each answer committed on its own so grading is pause- and retry-safe. Low-confidence scores are flagged for review, and a manual override always wins.",
  },
  {
    icon: Radio,
    title: "An invigilator's control room",
    body: "See every candidate's progress live. Grant extra time to a single student or the whole hall, broadcast a message that appears as a banner on their screens, or end the exam and auto-submit every paper at once.",
  },
  {
    icon: Save,
    title: "Built for power cuts",
    body: "Answers autosave every ten seconds with retry. If a machine crashes or loses power, the student logs back in and resumes at the question they were on, with their working intact.",
  },
];

const capabilities = [
  {
    icon: Users,
    title: "Students & records",
    items: [
      "Self-registration with admin approval",
      "Automatic exam numbers (GFC/26/0042)",
      "Classes, arms and subjects you control",
      "Bulk CSV import and Excel export",
      "Suspend, reset and forced password change",
    ],
  },
  {
    icon: BookOpen,
    title: "Question bank",
    items: [
      "Objective questions with passage support",
      "Theory with model steps, answer and rubric",
      "JSON package import with validation",
      "AI prompt converter for existing papers",
      "Past-questions catalogue",
    ],
  },
  {
    icon: ClipboardList,
    title: "Exams",
    items: [
      "Draft → scheduled → active → ended lifecycle",
      "Assign by class and arm",
      "Split-pane passages, maths keypad, working lines",
      "Question map, flagging and countdown",
      "Auto-submit when time runs out",
    ],
  },
  {
    icon: FileSpreadsheet,
    title: "Results",
    items: [
      "Objectives marked the moment a paper is submitted",
      "Per-exam scoresheet and per-candidate breakdown",
      "Student history with explanations and corrections",
      "Confidence-flagged review queue for theory",
      "Excel export per exam, per student or all",
    ],
  },
  {
    icon: Presentation,
    title: "Classroom",
    items: [
      "Assignments and class activity",
      "Syllabus tracking per subject",
      "Learning materials for students",
      "Teacher accounts with their own view",
      "Term work sits beside exam records",
    ],
  },
  {
    icon: Fingerprint,
    title: "Attendance",
    items: [
      "Daily register and roll-call",
      "Attendance station on a spare machine",
      "Fingerprint scanner or barcode scan-in",
      "Fingerprint enrolment per student",
      "Attendance history per student",
    ],
  },
  {
    icon: Wallet,
    title: "Bursary",
    items: [
      "Fee schedules, payments and receipts",
      "Student ledger — paid and outstanding",
      "Budget, payroll and expenses",
      "Procurement and financial reports",
      "Bursar accounts scoped to bursary only",
    ],
  },
  {
    icon: Smartphone,
    title: "Parent app",
    items: [
      "Results as soon as they are released",
      "Fee statements — amount paid and balance",
      "School announcements and notices",
      "Scheduled notifications for due dates",
      "Android and iOS",
    ],
  },
  {
    icon: DatabaseBackup,
    title: "Running it",
    items: [
      "Automatic backup on startup, pruned to a limit",
      "Back up now, export to file, restore",
      "Per-school branding baked into the build",
      "Custom staff roles with per-module access",
      "Windows, macOS and Linux",
    ],
  },
];

export default function ExamSlingPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFBFF] to-white pt-20 pb-20 md:pt-28 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6C5CE7]/10 to-[#FBBF24]/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#6C5CE7]">
              <GraduationCap className="h-3.5 w-3.5" />
              A Logizon product
            </span>

            <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1E1B4B] sm:text-5xl lg:text-[56px]">
              The system your school{" "}
              <span className="brush-highlight">runs on</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Exams and marking, the question bank, report cards, classroom and
              syllabus, attendance by fingerprint, the full bursary and a parent
              app — one application, running on your school&apos;s own network.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-[#5A45E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] transition-all hover:-translate-y-0.5 hover:border-[#6C5CE7] hover:text-[#6C5CE7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
              >
                All Logizon products
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ExamControlRoom />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {pillars.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-3xl border border-slate-200/80 bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-indigo-100/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#6C5CE7]">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h2 className="font-display mt-5 text-xl font-bold text-[#1E1B4B]">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capability matrix */}
      <section className="bg-[#FAFBFF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[42px]">
              Everything in the <span className="brush-highlight">box</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              ExamSling is one application, not a stack of add-ons. This is what
              a school gets on day one.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, items }) => (
              <article
                key={title}
                className="rounded-3xl border border-slate-200/80 bg-white p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#6C5CE7]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                    {title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C5CE7]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Branding note */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF3C7] text-amber-600">
              <Palette className="h-6 w-6" aria-hidden />
            </div>
          </div>
          <h2 className="font-display mt-6 text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
            It carries your school&apos;s name, not ours
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Each deployment is built with your school&apos;s name and logo on
            the login screens, the admin header and the student portal. Students
            and staff see your institution — the engineering underneath stays
            ours to maintain.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#6C5CE7] to-[#4B3BD4] px-8 py-14 text-center text-white shadow-2xl shadow-indigo-200/60 sm:px-12 md:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                See it run on your own network
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-indigo-100">
                Tell us your student numbers and how your exam hall is set up,
                and we will show you exactly how a sitting would go.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1E1B4B] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
