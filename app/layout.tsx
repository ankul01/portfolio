import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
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
