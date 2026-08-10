import type { Metadata, Viewport } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
    weight: ["200", "300", "400", "600", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suku.mrvin100.de";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sukū — Academic Records & Grade Management for African Universities",
    template: "%s · Sukū",
  },
  description:
    "Sukū turns end-of-session grading into signed, tamper-resistant transcripts. Teacher grade entry, admin validation, and on-demand student PDF downloads — with a built-in French honors system and batch Excel/ZIP export.",
  applicationName: "Sukū",
  keywords: [
    "academic records management",
    "grade management system",
    "transcript generation software",
    "university grade software",
    "African universities software",
    "student transcript PDF",
    "GPA calculation software",
    "registrar software",
    "academic transcript automation",
  ],
  authors: [{ name: "Sukū" }],
  creator: "Sukū",
  publisher: "Sukū",
  category: "education",
  formatDetection: { email: false, address: false, telephone: false },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Sukū" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sukū",
    url: SITE_URL,
    locale: "en_US",
    title: "Sukū — Academic Records & Grade Management for African Universities",
    description:
      "Transcripts in seconds. Grades validated, signed, locked. From teacher grade entry to admin validation to on-demand student PDF downloads.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sukū — Academic Records & Grade Management",
    description: "Transcripts in seconds. Grades validated, signed, locked — for African universities.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${robotoMono.variable} antialiased`}
      >
      <AppProvider>
        {children}
      </AppProvider>
      </body>
    </html>
  );
}