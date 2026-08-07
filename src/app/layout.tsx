import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin", "greek"],
});

const displayFont = Manrope({
  variable: "--font-display",
  subsets: ["latin", "greek"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "EK Legal | Δικηγορικό Γραφείο",
  description:
    "EK Legal — σύγχρονο δικηγορικό γραφείο. Εξειδικευμένη νομική καθοδήγηση σε εμπορικό, αστικό, εργατικό δίκαιο και δίκαιο ακινήτων, με δίκτυο συνεργαζόμενων νομικών και τεχνικών συμβούλων.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="el"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
