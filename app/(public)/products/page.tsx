import type { Metadata } from "next";
import ProductsSection from "@/components/home/ProductsSection";
import CtaSection from "@/components/home/CtaSection";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The software Logizon Technologies builds and runs — led by ExamSling, the offline-first exam platform for schools.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="What we build"
        title="Products"
        highlight="Products"
        intro="Logizon builds its own software. ExamSling is the one most of our attention goes to — the rest are at different stages of the same workbench."
      />
      <ProductsSection />
      <CtaSection />
    </div>
  );
}
