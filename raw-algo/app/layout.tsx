import type { Metadata } from "next";
import { Inter_Tight, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RAW ALGO | Modern Real Estate",
  description: "Thoughfully designed residences that blend comfort, style, and urban living.",
};

import { Header } from "@/components/layout/Header";

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interTight.className} ${spaceGrotesk.variable} antialiased bg-black text-white`}
      >
        <ReactQueryProvider>
          <Header />
          {children}
          <Toaster position="bottom-center" theme="dark" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
