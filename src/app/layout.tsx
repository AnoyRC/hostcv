import type { Metadata } from "next";
import { Spectral } from "next/font/google";
import type { ReactNode } from "react";
import { pageDescription, pageTitle, resume } from "@/lib/resume";
import "./globals.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
});

export const metadata: Metadata = {
  metadataBase: resume.siteUrl ? new URL(resume.siteUrl) : undefined,
  title: pageTitle,
  description: pageDescription,
  authors: [{ name: resume.name }],
  alternates: resume.siteUrl ? { canonical: "/" } : undefined,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "profile",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={spectral.variable}>
      <body>{children}</body>
    </html>
  );
}
