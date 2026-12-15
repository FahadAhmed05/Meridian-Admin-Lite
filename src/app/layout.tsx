import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Meridian Admin Lite — Analytics Dashboard Starter",
  description:
    "A free, MIT-licensed Next.js analytics dashboard starter with charts, sortable data tables and dark mode. Runs with no backend.",
  openGraph: {
    type: "website",
    title: "Meridian Admin Lite — Analytics Dashboard Starter",
    description:
      "A free, MIT-licensed Next.js analytics dashboard starter with charts, sortable data tables and dark mode. Runs with no backend.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Meridian Admin Lite — Analytics Dashboard Starter" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meridian Admin Lite — Analytics Dashboard Starter",
    description:
      "A free, MIT-licensed Next.js analytics dashboard starter with charts, sortable data tables and dark mode. Runs with no backend.",
    images: ["/og.png"],
  },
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
