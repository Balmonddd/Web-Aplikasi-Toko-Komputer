import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Makassar Xtream Computer — Toko Komputer & Gadget Terlengkap",
    template: "%s | Makassar Xtream Computer",
  },
  description:
    "Makassar Xtream Computer — Pusat penjualan komputer, laptop, PC gaming, dan aksesoris terlengkap di Makassar. Harga terbaik, pelayanan terbaik, kualitas terbaik.",
  keywords: ["toko komputer makassar", "laptop makassar", "PC gaming", "aksesoris komputer", "Makassar Xtream Computer"],
  openGraph: {
    title: "Makassar Xtream Computer — Toko Komputer Terlengkap",
    description: "Pusat penjualan komputer, laptop, dan aksesoris terlengkap di Makassar.",
    type: "website",
    locale: "id_ID",
    siteName: "Makassar Xtream Computer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen font-sans bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
