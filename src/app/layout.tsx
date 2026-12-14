import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meridian Admin Lite — Analytics Dashboard Starter",
  description:
    "A free Next.js analytics dashboard starter with charts, data tables and dark mode. One dashboard, MIT licensed.",
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ThemeProvider>{props.children}</ThemeProvider>
      </body>
    </html>
  );
}
