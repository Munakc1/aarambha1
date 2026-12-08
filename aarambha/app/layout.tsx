import type { Metadata } from "next";
import { Roboto, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./globals.css";

const sans = Roboto({ subsets: ["latin"], variable: "--f-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--f-serif" });

export const metadata: Metadata = {
  title: "Aarambha Courier | Courier & Logistics in Nepal",
  description: "Pickup, delivery, COD, tracking and return support for businesses in Nepal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}
