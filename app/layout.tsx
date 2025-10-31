import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// --- PERUBAHAN SEO DIMULAI DI SINI ---

export const metadata: Metadata = {
  // 1. metadataBase: Sangat penting agar URL OpenGraph Anda benar
  metadataBase: new URL("https://food-hub-zeta-bay.vercel.app"),

  // 2. Title: Menggunakan template agar dinamis di halaman lain
  title: {
    default: "FoodHub - Order Delicious Food Online",
    template: "%s | FoodHub", // Contoh: "Menu | FoodHub"
  },

  // 3. Description: Sedikit lebih detail
  description:
    "Order your favorite food online with fast delivery and amazing deals. Browse menus from the best restaurants in your city with FoodHub.",

  // 4. OpenGraph (OG) Tags: Untuk tampilan di media sosial
  openGraph: {
    title: "FoodHub - Order Delicious Food Online",
    description:
      "Fast delivery, amazing deals, and the best restaurants in town.",
    url: "https://food-hub-zeta-bay.vercel.app/",
    siteName: "FoodHub",
    images: [
      {
        url: "/logo.png", // Anda harus membuat file ini
        width: 1200,
        height: 630,
        alt: "FoodHub Promotion",
      },
    ],
    type: "website",
  },

  // 5. Twitter Tags: Khusus untuk Twitter
  twitter: {
    card: "summary_large_image",
    title: "FoodHub - Order Delicious Food Online",
    description: "Fast delivery, amazing deals, and the best restaurants.",
    images: ["/logo.png"], // Menggunakan gambar yang sama
  },

  // 6. Favicon dan Ikon Lainnya
  icons: {
    icon: "/logo.png",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  // 7. Theme Color: Untuk browser di HP
  themeColor: "#ffffff", // Ganti dengan warna brand Anda
};

// --- PERUBAHAN SEO SELESAI ---

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
