import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CrossSiteNav from "@/components/CrossSiteNav";
import Header from "@/components/Header";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.ankul.co.in'),
  title: 'Ankul Choudhry — Senior Engineering Manager | Payments, Insurtech & AI Platforms',
  description:
    '15 years building high-scale platforms and engineering orgs (6+ yrs EM) across payments, embedded insurance, and AI-agent workflows.',
  openGraph: {
    type: 'website',
    siteName: 'Ankul Choudhry — Portfolio',
    title: 'Ankul Choudhry — Senior Engineering Manager | Payments, Insurtech & AI Platforms',
    description:
      '15 years building high-scale platforms and engineering orgs (6+ yrs EM) across payments, embedded insurance, and AI-agent workflows.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ankul Choudhry — Senior Engineering Manager',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankul Choudhry — Senior Engineering Manager | Payments, Insurtech & AI Platforms',
    description:
      '15 years building high-scale platforms and engineering orgs (6+ yrs EM) across payments, embedded insurance, and AI-agent workflows.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <CrossSiteNav />
        <Header />
        {children}
      </body>
    </html>
  );
}
