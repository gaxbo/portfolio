import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const agpx = localFont({
  src: "./fonts/AGPX.otf",
  variable: "--font-agpx",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "gabo page — creative director",
  description:
    "Portfolio of gabo page — graphic design, motion, video editing & content strategy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${agpx.variable} ${dmSans.variable} antialiased`}
    >
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
