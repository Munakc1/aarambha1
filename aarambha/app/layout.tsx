import type { Metadata } from "next";
import { Roboto, Source_Serif_4 } from "next/font/google";

import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./globals.css";

const sans = Roboto({
  subsets: ["latin"],
  variable: "--f-sans",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--f-serif",
});

export const metadata: Metadata = {
  title: "Aarambha Courier | Courier & Logistics in Nepal",
  description:
    "Pickup, delivery, COD, tracking and return support for businesses in Nepal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="m-0 p-0">
        {/* Top contact bar: normal flow, scrolls away */}
        <TopBar />

        {/* Starts exactly below the TopBar */}
        <div className="relative">
          <Header />
          <main>{children}</main>
        </div>

        <Footer />
      </body>
    </html>
  );
}