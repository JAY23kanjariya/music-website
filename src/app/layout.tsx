import type { Metadata } from "next";
import { Poppins, Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const getPoppins = Poppins({
  subsets: ['latin'],
  weight: '400',
})

export const metadata: Metadata = {
  title: "Music Website",
  description: "Music Website Description",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(getPoppins.className, "font-sans", geist.variable, "dark")}

    >
      <body className="min-h-full flex flex-col">
        <div className="relative w-full flex justify-center items-center">
          <Navbar />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
