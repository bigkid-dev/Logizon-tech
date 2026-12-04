import { Users, Clock, GraduationCap, Database, Radio } from "lucide-react";

/**
 * A representation of the real ExamSling admin dashboard — sidebar, LAN server
 * status, stat row and live exam list.
 * Illustrative figures, real product surface.
 */

const navSections = [
  "Overview",
  "Students",
  "Exams",
  "Questions",
  "Results",
  "Classroom",
  "Attendance",
  "Bursary",
  "Parents App",
  "System",
];

const stats = [
  { icon: Users, value: "539", label: "Writing now" },
  { icon: Clock, value: "12", label: "Active exams" },
  { icon: GraduationCap, value: "743", label: "Students" },
  { icon: Database, value: "3,787", label: "Questions" },
];

const liveExams = [
  { name: "Business Studies Theory", meta: "184 writing · 32 submitted" },
  { name: "Biology — Exam", meta: "147 writing · 9 submitted" },
  { name: "Further Mathematics", meta: "126 writing · 41 submitted" },
  { name: "Economics — Objective", meta: "82 writing · 55 submitted" },
];

export default function ExamControlRoom() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-[#EDE9FE] via-white to-[#FEF3C7] opacity-60 blur-2xl"
      />

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-indigo-100/70">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="mx-auto text-[11px] font-semibold text-slate-500">
            ExamSling
          </span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-36 shrink-0 border-r border-slate-100 bg-white p-3 sm:block">
            <div className="flex items-center gap-2 px-1 pb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#6C5CE7] text-[10px] font-black text-white">
                S
              </span>
              <span className="truncate text-[11px] font-bold text-[#1E1B4B]">
                Your School
              </span>
            </div>

            <ul className="space-y-[3px]">
              {navSections.map((section, i) => (
                <li
                  key={section}
                  className={`truncate rounded-md px-2 py-[5px] text-[10px] font-semibold ${
                    i === 0 ? "bg-[#EDE9FE] text-[#6C5CE7]" : "text-slate-500"
                  }`}
                >
                  {section}
                </li>
              ))}
            </ul>

            {/* LAN server card */}
            <div className="mt-3 rounded-lg border border-slate-100 bg-[#F8F9FE] p-2">
              <p className="flex items-center gap-1 text-[8px] font-bold text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                SERVER ONLINE
              </p>
              <p className="mt-0.5 text-[8px] leading-tight text-slate-500">
                Secure LAN exam server
              </p>
            </div>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1 bg-[#F8F9FE] p-4">
            {/* Top bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[9px] font-semibold text-slate-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                LAN 192.168.1.50:4700
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[9px] font-semibold text-slate-500">
                <Radio className="h-2.5 w-2.5 text-[#6C5CE7]" aria-hidden />
                Live
              </span>
            </div>

            <h3 className="font-display mt-3 text-base font-extrabold text-[#1E1B4B]">
              Dashboard
            </h3>

            {/* Stat row */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-2.5 py-2"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EDE9FE] text-[#6C5CE7]">
                    <Icon className="h-3 w-3" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="font-display block text-sm font-extrabold leading-none tabular-nums text-[#1E1B4B]">
                      {value}
                    </span>
                    <span className="block truncate text-[9px] text-slate-500">
                      {label}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            {/* Live exams */}
            <div className="mt-2.5 rounded-xl border border-slate-100 bg-white p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Overview
              </p>

              <ul className="mt-2 space-y-1.5">
                {liveExams.map((exam) => (
                  <li
                    key={exam.name}
                    className="flex items-center gap-2 rounded-lg bg-[#F8F9FE] px-2 py-1.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[10px] font-bold text-[#1E1B4B]">
                          {exam.name}
                        </span>
                        <span className="shrink-0 rounded bg-rose-50 px-1 py-px text-[7px] font-bold text-rose-600">
                          Live Now
                        </span>
                      </span>
                      <span className="block truncate text-[8px] text-slate-500">
                        {exam.meta}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-md bg-[#6C5CE7] px-2 py-1 text-[8px] font-bold text-white">
                      Watch live
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
