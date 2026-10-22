import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Notes from the Logizon team on building offline-first software, running exams at scale, and the engineering behind ExamSling.",
  alternates: { canonical: "/blog" },
};

/**
 * Add posts here as they are written. The page renders an honest empty state
 * until there is something real to publish.
 */
const posts: {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}[] = [];

export default function BlogPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="From the team"
        title="Notes"
        highlight="Notes"
        intro="Writing on offline-first software, running exams at scale, and the engineering decisions behind what we build."
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-slate-300 bg-[#FAFBFF] px-8 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE9FE] text-[#6C5CE7]">
                <PenLine className="h-6 w-6" aria-hidden />
              </div>
              <h2 className="font-display mt-5 text-xl font-bold text-[#1E1B4B]">
                Nothing published yet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We are heads-down building. The first notes will land here —
                until then, the product pages are the best read.
              </p>
              <Link
                href="/products/examsling"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-[#5A45E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C5CE7]"
              >
                Read about ExamSling
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-3xl border border-slate-200/80 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/50"
                >
                  <p className="text-xs font-medium text-slate-400">
                    {post.date} · {post.readTime}
                  </p>
                  <h2 className="font-display mt-3 text-xl font-bold text-[#1E1B4B]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
