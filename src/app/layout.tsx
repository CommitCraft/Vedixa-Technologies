import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vedixa.com"),
  title: {
    default: "Vedixa Technologies | Premium Digital, AI, and Design Studio",
    template: "%s | Vedixa Technologies",
  },
  description:
    "Vedixa Technologies builds luxury-grade digital products, AI solutions, websites, mobile apps, cloud platforms, and architecture-led project delivery.",
  keywords: [
    "Vedixa Technologies",
    "software development",
    "AI solutions",
    "website development",
    "mobile app development",
    "cloud solutions",
    "IT consulting",
    "architecture design",
    "BIM",
  ],
  openGraph: {
    title: "Vedixa Technologies | Premium Digital, AI, and Design Studio",
    description:
      "A modern corporate website for software, AI, cloud, architecture, BIM, and project management services.",
    type: "website",
    siteName: "Vedixa Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedixa Technologies | Premium Digital, AI, and Design Studio",
    description:
      "Luxury-grade digital products, AI solutions, and architecture-led project delivery.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-background text-foreground">
        <ThemeProvider>
          <div suppressHydrationWarning className="relative flex min-h-screen flex-col overflow-hidden">
            <ScrollProgress />
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
