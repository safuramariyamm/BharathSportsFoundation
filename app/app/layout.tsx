import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Bharat Sports Foundation | Empowering India's Athletes",
  description: "Bharat Sports Foundation — nurturing grassroots talent, building champions, and transforming lives through sport across India.",
  keywords: "sports foundation India, athlete development, sports NGO, grassroots sports",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-inter bg-bg text-gray-900 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
