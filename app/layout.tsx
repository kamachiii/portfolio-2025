import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { CustomCursor } from "@/components/custom-cursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Muhammad Kamil | Fullstack Developer",
    template: "%s | Muhammad Kamil",
  },
  description: "Portfolio of Muhammad Kamil, a Fullstack Developer and Informatics Engineering Student specializing in scalable backend systems and interactive frontend applications.",
  keywords: ["Fullstack Developer", "Backend Developer", "Frontend Developer", "Next.js", "React", "Go", "Laravel", "Portfolio", "Muhammad Kamil"],
  authors: [{ name: "Muhammad Kamil" }],
  creator: "Muhammad Kamil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kamil.dev", // Replace with actual domain if known, or cleaner
    title: "Muhammad Kamil | Fullstack Developer",
    description: "Building scalable backend systems and interactive user experiences.",
    siteName: "Muhammad Kamil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Kamil | Fullstack Developer",
    description: "Building scalable backend systems and interactive user experiences.",
    creator: "@kamil_dev", // Placeholder
  },
  metadataBase: new URL("https://kamil.dev"), // Important for OG images resolution
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
