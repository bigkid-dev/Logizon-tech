/**
 * Single source of truth for Logizon's public marketing content.
 *
 * Keeping product copy here (rather than inline in each section) means the
 * homepage, products page and footer can never drift out of sync.
 */

export const company = {
  name: "Logizon Technologies",
  short: "Logizon",
  tagline: "Software built in Nigeria, for how Africa actually works.",
  summary:
    "Logizon Technologies is a Nigerian product company. We build and run our own software — starting with ExamSling, the system schools use to run exams, classrooms, attendance and accounts, entirely on their own network.",
  location: "Lagos, Nigeria",
  email: "hello@logizon.com.ng",
} as const;

export type Product = {
  slug: string;
  name: string;
  division: string;
  status: "Live" | "In Beta" | "In Development";
  headline: string;
  description: string;
  href?: string;
  accent: string;
  accentBg: string;
};

/** ExamSling is the flagship — it leads every product surface on the site. */
export const flagship: Product = {
  slug: "examsling",
  name: "ExamSling",
  division: "Edutech",
  status: "Live",
  headline: "The system your school runs on.",
  description:
    "Exams, question bank, results and report cards, classroom and syllabus, attendance with fingerprint roll-call, the full bursary, and a parent app — one application, running on the school's own network. Exam day never waits on the internet.",
  accent: "#6C5CE7",
  accentBg: "#EDE9FE",
};

export const products: Product[] = [
  flagship,
  {
    slug: "logipay",
    name: "LogiPay",
    division: "Fintech",
    status: "Live",
    headline: "Payments without borders.",
    description:
      "Payment infrastructure and online commerce tooling built for the way Africans actually transact.",
    href: "https://logipay.tech",
    accent: "#059669",
    accentBg: "#D1FAE5",
  },
  {
    slug: "chrafty",
    name: "Chrafty",
    division: "For Companies",
    status: "Live",
    headline: "Your vision, our engineering team.",
    description:
      "We partner with businesses to build custom digital products — from first concept through to launch and support.",
    href: "https://chrafty.com",
    accent: "#D97706",
    accentBg: "#FEF3C7",
  },
  {
    slug: "sling-id",
    name: "Sling-ID",
    division: "Developer Infrastructure",
    status: "In Development",
    headline: "Identity and licensing, as an API.",
    description:
      "The activation, licensing and device-identity layer that powers our own products — being opened up for other developers.",
    accent: "#0284C7",
    accentBg: "#E0F2FE",
  },
  {
    slug: "ministry-suite",
    name: "Ministry Suite",
    division: "FaithTech",
    status: "In Development",
    headline: "Technology for ministry.",
    description:
      "Tools that help churches and ministries connect with, organise and grow their communities.",
    accent: "#7C3AED",
    accentBg: "#EDE9FE",
  },
  {
    slug: "shoyah",
    name: "Shoyah",
    division: "Logistics",
    status: "In Development",
    headline: "Move anything, anywhere.",
    description:
      "Delivery and dispatch infrastructure designed for speed and reliability across Nigerian cities.",
    accent: "#E11D48",
    accentBg: "#FFE4E6",
  },
];

/** What ExamSling actually does — drawn from the shipped product, not aspiration. */
export const examslingFeatures = [
  {
    title: "Works with the internet down",
    description:
      "Exams run over the school's own network. A dropped connection on exam day stops nothing, because nothing depended on it.",
    icon: "wifi-off",
  },
  {
    title: "Theory marked by AI, approved by a teacher",
    description:
      "Theory answers are graded against the marking guide the teacher wrote. Low-confidence scores go to a review queue, and a manual override always wins.",
    icon: "sparkles",
  },
  {
    title: "A live control room",
    description:
      "Watch every candidate's progress as it happens. Grant extra time to one student or the whole hall, broadcast a message, or end the exam with auto-submit.",
    icon: "radio",
  },
  {
    title: "Nothing gets lost",
    description:
      "Answers autosave every ten seconds and survive a crash or a power cut. A student resumes exactly where they stopped.",
    icon: "save",
  },
  {
    title: "Attendance by fingerprint",
    description:
      "An attendance station takes roll-call from a fingerprint scanner or a barcode, so the register is done before the first lesson starts.",
    icon: "fingerprint",
  },
  {
    title: "The bursary, not just the exam hall",
    description:
      "Fees and payments, budget, payroll and expenses, procurement and financial reports — with bursar accounts that only see what they should.",
    icon: "wallet",
  },
  {
    title: "Classroom and coursework",
    description:
      "Assignments, class activity, syllabus tracking and learning materials sit beside the exam engine, so term work and exams share one record.",
    icon: "book-open",
  },
  {
    title: "Parents in the loop",
    description:
      "A companion mobile app gives parents their child's results, fee statements and school announcements — with scheduled notifications.",
    icon: "smartphone",
  },
] as const;

export const capabilities = [
  {
    title: "Product engineering",
    description:
      "We design, build and operate our own software end to end — desktop, mobile, web and the infrastructure underneath it.",
    icon: "layers",
  },
  {
    title: "Offline-first systems",
    description:
      "Software that keeps working when the network does not. Local-first data, sync when you can, degrade gracefully when you cannot.",
    icon: "wifi-off",
  },
  {
    title: "Applied AI",
    description:
      "AI used where it earns its place — grading theory answers, converting documents into question banks — always with a human able to overrule it.",
    icon: "sparkles",
  },
  {
    title: "Mobile applications",
    description:
      "Native-grade Android and iOS apps for the people on the other side of the product: parents, students, customers and field teams.",
    icon: "smartphone",
  },
  {
    title: "Payments & commerce",
    description:
      "Collections, settlements and checkout flows built for Nigerian rails and the realities of local reconciliation.",
    icon: "credit-card",
  },
  {
    title: "Deployment & support",
    description:
      "Installation, per-school branding, automatic backups and the ongoing support that keeps a deployment healthy after launch.",
    icon: "life-buoy",
  },
] as const;
