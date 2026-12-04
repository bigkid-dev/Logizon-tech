import { capabilities } from "@/lib/content";
import Icon, { type IconName } from "../ui/Icon";
import SectionDecor from "../ui/SectionDecor";

/** What Logizon does as an engineering company. */
export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative bg-[#FAFBFF] py-20 md:py-28 overflow-hidden">
      <SectionDecor variant="corner" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#1E1B4B] sm:text-4xl lg:text-[42px]">
            What we <span className="brush-highlight">build</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
            The same engineering that runs ExamSling in schools is what we bring
            to every product we take on.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#6C5CE7]">
                <Icon name={item.icon as IconName} className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-[#1E1B4B]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
