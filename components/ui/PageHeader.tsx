/** Shared banner for interior pages, so every page opens with the same rhythm. */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
}) {
  const parts = highlight ? title.split(highlight) : null;

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#FAFBFF] to-white pt-20 pb-16 md:pt-28 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6C5CE7]/10 to-[#FBBF24]/10 blur-3xl"
      />

      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-widest text-[#6C5CE7]">
            {eyebrow}
          </p>
        )}

        <h1 className="font-display mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1E1B4B] sm:text-5xl lg:text-[52px]">
          {parts ? (
            <>
              {parts[0]}
              <span className="brush-highlight">{highlight}</span>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </h1>

        {intro && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
