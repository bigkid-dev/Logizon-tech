import SectionDecor from "../ui/SectionDecor";

/**
 * The ExamSling exam-day sequence. Explains the product as a process,
 * which is how school administrators actually evaluate it.
 */

const steps = [
  {
    step: "01",
    title: "Build the bank",
    body: "Load objective and theory questions by hand, import a JSON package, or convert an existing past-paper document into questions automatically.",
  },
  {
    step: "02",
    title: "Schedule the exam",
    body: "Pick the questions, assign the classes and arms that sit it, and move the exam from draft to scheduled. Students get their exam numbers.",
  },
  {
    step: "03",
    title: "Students write",
    body: "Candidates log in from any machine on the school network. Objectives, theory with working lines and a maths keypad, flagging, and a question map.",
  },
  {
    step: "04",
    title: "Results, same day",
    body: "Objectives are marked on submission. Theory is graded against the teacher's rubric, flagged for review where confidence is low, then exported to Excel.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative bg-[#FAFBFF] py-20 md:py-28 overflow-hidden">
      <SectionDecor variant="soft" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[42px]">
            From question bank to results in{" "}
            <span className="brush-highlight">one sitting</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            Exam day has enough going wrong already. ExamSling is built so the
            software is never the thing that does.
          </p>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.step}
              className="relative rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
            >
              {/* Connector line between cards on wide screens */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-0 top-12 hidden h-px w-6 translate-x-full bg-slate-200 lg:block"
                />
              )}

              <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E1B4B] text-sm font-extrabold tabular-nums text-white">
                {s.step}
              </span>

              <h3 className="font-display mt-5 text-lg font-bold text-[#1E1B4B]">
                {s.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
