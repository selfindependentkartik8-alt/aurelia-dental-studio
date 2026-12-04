import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Aurelia Dental Studio & Implant Centre | Premium Dentist in Shimla",
  description:
    "Premium multispeciality and cosmetic dental clinic on Mall Road, Shimla. Dental implants, smile makeover, clear aligners, teeth whitening and kids dentistry with experienced specialists since 2015.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${display.variable} ${body.variable} bg-[#F8F6F0] font-[family-name:var(--font-body)] text-[#242A2B] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}