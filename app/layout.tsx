import type { Metadata } from "next";
import "./globals.css";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const websiteData = rawData as WebsiteData;
const category = websiteData.categories.EducationUniversity;
const shared = category.templateComponents["template-1"].shared;

const headerVariant =
  category.sections.Header.variants[
    shared.Header as keyof typeof category.sections.Header.variants
  ];
const footerVariant =
  category.sections.Footer.variants[
    shared.Footer as keyof typeof category.sections.Footer.variants
  ];

export const metadata: Metadata = {
  title: `${websiteData.common.siteNamePrimary} ${websiteData.common.siteNameAccent}`,
  description: websiteData.common.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-white text-slate-900">
        <Navbar common={websiteData.common} data={headerVariant} />
        {children}
        <Footer common={websiteData.common} data={footerVariant} />
      </body>
    </html>
  );
}