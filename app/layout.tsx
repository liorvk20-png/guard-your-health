import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ScrollProgress from "@/components/ScrollProgress";
import { getLogoMarkSrc } from "@/lib/logo";
import { siteUrl } from "@/lib/site-url";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const description =
  "A structured path back to energy, focus, and strength — one-on-one fitness, nutrition and mindset coaching built around your real life.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Guard Your Health — Fitness & Nutrition",
    template: "%s | Guard Your Health",
  },
  description,
  openGraph: {
    title: "Guard Your Health — Fitness & Nutrition",
    description,
    url: siteUrl,
    siteName: "Guard Your Health",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Guard Your Health", description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ScrollProgress />
        <Header markSrc={getLogoMarkSrc()} />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
