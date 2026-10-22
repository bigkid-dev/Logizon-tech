import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.logizon.com.ng"),

  title: {
    default: "Logizon Technologies — Makers of ExamSling",
    template: "%s | Logizon Technologies",
  },

  description:
    "Logizon Technologies is a Nigerian product company. We build and run our own software — led by ExamSling, the system schools use to run exams, classrooms, attendance and accounts on their own network.",

  keywords: [
    "ExamSling",
    "CBT software Nigeria",
    "offline exam software",
    "computer based test school",
    "school exam software Nigeria",
    "WAEC NECO JAMB CBT practice",
    "school management software Nigeria",
    "AI exam marking",
    "Nigerian software company",
    "Logizon",
    "LogiPay",
    "Chrafty",
  ],

  authors: [
    { name: "Logizon Technologies", url: "https://www.logizon.com.ng" },
  ],
  creator: "Logizon Technologies",
  publisher: "Logizon Technologies",

  icons: {
    icon: "/logizon-log.png",
    shortcut: "/logizon-log.png",
    apple: "/logizon-log.png",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://www.logizon.com.ng",
    siteName: "Logizon Technologies",
    title: "Logizon Technologies — Makers of ExamSling",
    description:
      "Software built in Nigeria, for how Africa actually works. ExamSling runs a school's entire exam over its own network — no internet required.",
    images: [
      {
        url: "/og-image.png", // add a 1200x630 OG image to your /public folder
        width: 1200,
        height: 630,
        alt: "Logizon Technologies — makers of ExamSling",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Logizon Technologies — Makers of ExamSling",
    description:
      "ExamSling runs a school's entire exam over its own network — no internet required. Built in Nigeria by Logizon.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://www.logizon.com.ng",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#4b5563] antialiased selection:bg-[#ede9fe] selection:text-[#6c5ce7]">{children}</body>
    </html>
  );
}
