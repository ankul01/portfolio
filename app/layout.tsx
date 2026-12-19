import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
