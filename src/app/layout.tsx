import type { Metadata } from "next";
import { Suspense } from "react";
import { Dancing_Script, Poppins, Quicksand } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import LeafBreeze from "@/components/layout/LeafBreeze";
import AosInit from "@/components/layout/AosInit";
import HideInStudio from "@/components/layout/HideInStudio";

const poppins = Poppins({ subsets: ["latin"], weight: "700", style: ["normal", "italic"], variable: "--font-poppins" });
const quicksand = Quicksand({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-quicksand" });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-dancing-script" });

export const metadata: Metadata = {
  title: { default: "LankaLiftLuxe", template: "%s | LankaLiftLuxe" },
  description: "Luxury private tours and airport transfers in Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${quicksand.variable} ${dancing.variable}`}>
      <body>
        <Suspense>
          <HideInStudio><Header /></HideInStudio>
        </Suspense>
        {children}
        <Suspense>
          <HideInStudio>
            <Footer />
            <FloatingWhatsApp />
            <LeafBreeze />
            <AosInit />
          </HideInStudio>
        </Suspense>
      </body>
    </html>
  );
}
