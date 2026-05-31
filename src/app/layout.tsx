import type { Metadata } from "next";
import { Inter, Manrope, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Legal Campus Consultancy (LCC) | Premium Legal Advisory",
  description:
    "Premium legal consultancy template for corporate advisory, compliance, and strategic legal services. Placeholder content only.",
  keywords: [
    "legal consultancy",
    "corporate law",
    "legal advisory",
    "LCC",
    "Legal Campus Consultancy",
  ],
  openGraph: {
    title: "Legal Campus Consultancy (LCC)",
    description: "Premium legal advisory for modern enterprises",
    type: "website",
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
      className={`${poppins.variable} ${inter.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
