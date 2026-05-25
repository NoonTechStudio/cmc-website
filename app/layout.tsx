import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ClearMyCase — Ward Councillor Case Management Platform",
    template: "%s | ClearMyCase",
  },
  description:
    "ClearMyCase gives newly elected UK ward councillors a professional case management platform — with a resident portal, GDPR compliance, and mobile field reporting built in from day one.",
  keywords: [
    "ward councillor",
    "case management",
    "UK council",
    "GDPR compliance",
    "resident portal",
    "constituency management",
    "councillor software",
    "local government",
  ],
  authors: [{ name: "NoonTechStudio" }],
  creator: "NoonTechStudio",
  publisher: "ClearMyCase",
  metadataBase: new URL("https://clearmycase.co.uk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://clearmycase.co.uk",
    siteName: "ClearMyCase",
    title: "ClearMyCase — The smarter way to serve your ward",
    description:
      "Professional case management for UK ward councillors. Resident portal, GDPR compliance, and mobile field reporting — built in from day one.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClearMyCase — Ward Councillor Case Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearMyCase — The smarter way to serve your ward",
    description:
      "Professional case management for UK ward councillors. Resident portal, GDPR compliance, and mobile field reporting.",
    images: ["/og-image.png"],
    creator: "@clearmycase",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${jakarta.variable} ${inter.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#1A1A2E] antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
