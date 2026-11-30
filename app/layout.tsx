import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fajaryusuf.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fajar Yusuf — Software, Full-Stack & Systems Engineer",
    template: "%s | Fajar Yusuf",
  },
  description:
    "Software, Full-Stack, and Systems Engineer building high-availability web platforms, industrial telemetry pipelines, and developer tools.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Fajar Yusuf",
    title: "Fajar Yusuf — Software, Full-Stack & Systems Engineer",
    description:
      "Software, Full-Stack, and Systems Engineer building high-availability web platforms, industrial telemetry pipelines, and developer tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fajar Yusuf — Software, Full-Stack & Systems Engineer",
    description:
      "Software, Full-Stack, and Systems Engineer building high-availability web platforms, industrial telemetry pipelines, and developer tools.",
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
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="min-h-full flex flex-col bg-canvas text-ink font-sans selection:bg-accent-soft selection:text-accent"
      >
        <ThemeProvider>
          <ScrollProgress />
          <CommandPalette />
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
