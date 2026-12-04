import {
  PurpleSquiggle,
  YellowSquiggle,
  DotGrid,
  PinkTriangle,
  YellowPlus,
} from "./DecorativeElements";

/**
 * Scattered background shapes — squiggles, triangles, plus marks and dot grids.
 *
 * Purely decorative: the layer is aria-hidden and pointer-events-none, so it
 * never intercepts clicks or reaches a screen reader. Shapes are hidden below
 * `md` where they would crowd the copy.
 *
 * Layering: this sits at `z-0`, NOT a negative z-index. A negative z-index
 * child paints behind its parent's own background, so on a section with a
 * background colour or gradient the shapes would be invisible. The section's
 * content wrapper therefore carries `relative z-10` to stay above this layer.
 *
 * The parent <section> must be `relative` (and ideally `overflow-hidden`) —
 * every shape is positioned against it.
 */

type Variant = "hero" | "alt" | "soft" | "corner";

export default function SectionDecor({ variant }: { variant: Variant }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 hidden select-none md:block"
    >
      {/* Shapes live in the top and bottom bands and the outer gutters, clear
          of the text column and the product frame. */}
      {variant === "hero" && (
        <>
          <PurpleSquiggle className="absolute left-[1%] top-[4%] w-20 rotate-[-10deg] opacity-60" />
          <YellowSquiggle className="absolute right-[2%] top-[3%] w-24 rotate-[6deg] opacity-60" />
          <YellowPlus className="absolute bottom-[10%] left-[2%] w-5 text-amber-400 opacity-70" />
          <DotGrid rows={3} cols={4} className="absolute bottom-[6%] left-[46%] opacity-25" />
          <PinkTriangle className="absolute bottom-[12%] right-[2%] w-7 rotate-12 opacity-60" />
        </>
      )}

      {variant === "alt" && (
        <>
          <YellowSquiggle className="absolute left-[1%] top-[6%] w-20 rotate-[-10deg] opacity-50" />
          <PinkTriangle className="absolute right-[2%] top-[9%] w-6 -rotate-12 opacity-50" />
          <DotGrid rows={3} cols={4} className="absolute bottom-[7%] right-[2%] opacity-20" />
        </>
      )}

      {variant === "soft" && (
        <>
          <PurpleSquiggle className="absolute right-[1%] top-[6%] w-20 rotate-[8deg] opacity-50" />
          <YellowPlus className="absolute bottom-[9%] left-[2%] w-5 text-amber-400 opacity-60" />
          <DotGrid rows={3} cols={4} className="absolute left-[1%] top-[8%] opacity-20" />
        </>
      )}

      {variant === "corner" && (
        <>
          <PinkTriangle className="absolute left-[2%] top-[7%] w-6 rotate-[18deg] opacity-50" />
          <YellowSquiggle className="absolute bottom-[8%] right-[1%] w-20 rotate-[-6deg] opacity-50" />
        </>
      )}
    </div>
  );
}
