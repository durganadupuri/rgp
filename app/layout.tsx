import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "RGP | RGP Swaadh Farms",
  description:
    "RGP Swaadh Farms – diversified agriculture, poultry, food processing, export division, DTCP layouts, and infrastructure projects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">

        <div className="flex min-h-screen flex-col">
          <Header />
          
          {/* Main content area */}
          <main className="flex-1">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
