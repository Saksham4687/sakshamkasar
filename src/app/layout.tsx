import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06060b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Saksham Kasar | Full-Stack & Cloud Software Engineer",
  description:
    "Portfolio of Saksham Kasar — Full-Stack & Cloud Software Engineer, AI & Data Science undergraduate, and Founder of Rivexta Technologies. Building scalable web applications, RAG/AI systems, and AWS cloud infrastructure.",
  keywords: [
    "Saksham Kasar",
    "Full-Stack Software Engineer",
    "Cloud Engineer",
    "AI & Data Science",
    "Full-Stack Developer",
    "AWS",
    "Next.js",
    "Rivexta Technologies",
    "Pune Software Engineer",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.linkedin }],
  creator: "Saksham Kasar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Saksham Kasar | Full-Stack & Cloud Software Engineer",
    description:
      "Building scalable web applications, intelligent AI solutions, and cloud-powered digital products. Explore projects, AWS FinOps & GenAI engineering work, and resume.",
    siteName: "Saksham Kasar Portfolio",
    images: [
      {
        url: "/assets/saksham-kasar.jpg",
        width: 800,
        height: 960,
        alt: "Saksham Kasar — Full-Stack & Cloud Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saksham Kasar | Full-Stack & Cloud Software Engineer",
    description:
      "Full-Stack & Cloud Software Engineer, AI & Data Science undergraduate, and Founder of Rivexta Technologies.",
    images: ["/assets/saksham-kasar.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#06060b] text-slate-50 font-sans antialiased selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
