import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ScrollToTop } from "@/components/ScrollToTop";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Batuhan & Sude",
  description: "Seninle geçen zaman. Anılar, zaman çizgisi ve notlar.",
  icons: {
    icon: "/hearth.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={cn(playfair.variable, lora.variable)}>
      <body className="min-h-screen bg-background font-body text-foreground">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
