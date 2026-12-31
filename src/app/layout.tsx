import {Footer} from "@/components/footer"
import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/navbar";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WedPlan | Plan your perfect day",
  description: "A trusted marketplace connecting couples with wedding vendors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-ivory text-stone-800 antialiased">
        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer /> <Toaster position="top-center" richColors toastOptions={{ style: { fontFamily: "var(--font-dm-sans)" } }} />
      </body>
    </html>
  );
}

