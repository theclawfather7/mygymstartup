import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MyGym Startup — From Trainer to Owner",
  description:
    "Learn how to open your own gym facility with less overhead, more clients, and a business that actually lasts. From trainers with 30+ years of experience.",
  openGraph: {
    title: "MyGym Startup — From Trainer to Owner",
    description:
      "Stop training other people's members. Build your own gym business the right way.",
    url: "https://mygymstartup.com",
    siteName: "MyGym Startup",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
