import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Pahasara | UCSC Official Media Unit",
  description:
    "Pahasara is the official media unit of the University of Colombo School of Computing (UCSC). Photography, Videography, Design & Content Creation.",
  keywords: [
    "Pahasara",
    "UCSC",
    "University of Colombo",
    "School of Computing",
    "Media Unit",
    "Photography",
    "Videography",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${poppins.className}`}>{children}</body>
    </html>
  );
}
