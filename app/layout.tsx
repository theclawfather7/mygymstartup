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
    images: [
      {
        url: "https://mygymstartup.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MyGym Startup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyGym Startup — From Trainer to Owner",
    description: "Stop training other people's members. Build your own gym business the right way.",
    images: ["https://mygymstartup.vercel.app/og-image.jpg"],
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
