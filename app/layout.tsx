import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GradientMesh from "./components/GradientMesh";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Portfolio - Developer Portfolio",
  description: "A professional developer portfolio built with Next.js 14",
  keywords: ["portfolio", "developer", "web development", "Next.js"],
  authors: [{ name: "Portfolio" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="hsl(35 25% 10%)" />
      </head>
      <body className={cn(inter.className, "relative bg-[#0f0f0f] text-foreground transition-colors duration-700")}>
        <GradientMesh variant="fixed" className="opacity-80" />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 w-full transition-colors duration-700">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
