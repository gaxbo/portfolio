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
  metadataBase: new URL("https://www.gabocreates.me"),
  title: "Gabo Page — Creative Director",
  description:
    "Built like a renaissance man. Hired like a creative agency. Creative direction, design, motion, video & strategy.",
  openGraph: {
    title: "Gabo Page — Creative Director",
    description:
      "Built like a renaissance man. Hired like a creative agency. Creative direction, design, motion, video & strategy.",
    url: "https://www.gabocreates.me",
    siteName: "Gabo Page",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabo Page — Creative Director",
    description:
      "Built like a renaissance man. Hired like a creative agency.",
  },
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
      <body suppressHydrationWarning>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
