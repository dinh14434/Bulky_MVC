import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Do The Vinh | Backend Developer (.NET)",
    template: "%s | Do The Vinh"
  },
  description:
    "Portfolio of Do The Vinh, backend developer focused on logistics and warehouse systems with .NET, SQL Server, and multi-tier architecture.",
  openGraph: {
    title: "Do The Vinh | Backend Developer (.NET)",
    description:
      "Backend developer focused on logistics and warehouse systems. ERP/warehouse integrations, performance tuning, and multi-tier .NET architecture.",
    url: "https://example.com",
    siteName: "Do The Vinh Portfolio",
    locale: "en_US",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
