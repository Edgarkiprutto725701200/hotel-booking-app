import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StayEasy - Find & Book Perfect Hotels Worldwide",
  description:
    "Search and book from 500,000+ hotels worldwide. Best price guaranteed. Instant confirmation.",
  keywords: "hotel booking, travel, accommodation, best hotels, cheap hotels",
  authors: [{ name: "StayEasy" }],
  openGraph: {
    title: "StayEasy - Find & Book Perfect Hotels Worldwide",
    description:
      "Search and book from 500,000+ hotels worldwide. Best price guaranteed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} 
        min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}