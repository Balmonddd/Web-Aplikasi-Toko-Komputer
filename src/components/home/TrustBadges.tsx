"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, Headphones, CreditCard, RotateCcw, Award } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    desc: "Kirim ke seluruh Indonesia dalam 1-3 hari kerja",
    color: "#e12121",
  },
  {
    icon: ShieldCheck,
    title: "Garansi Resmi",
    desc: "Semua produk bergaransi resmi dari distributor",
    color: "#22a91f",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    desc: "Tim kami siap membantu kapan saja via WhatsApp",
    color: "#0ea5e9",
  },
  {
    icon: CreditCard,
    title: "Cicilan 0%",
    desc: "Tersedia cicilan tanpa bunga hingga 12 bulan",
    color: "#8b5cf6",
  },
  {
    icon: RotateCcw,
    title: "30 Hari Retur",
    desc: "Retur gratis jika produk bermasalah",
    color: "#f47920",
  },
  {
    icon: Award,
    title: "Harga Terbaik",
    desc: "Jaminan harga termurah se-Makassar",
    color: "#e31e7a",
  },
];

export default function TrustBadges() {
  return (
    <section className="py-8 px-4">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Kenapa Belanja di <span className="text-red-600">Makassar Xtream?</span>
          </h2>
          <p className="text-sm text-gray-500 mt-1">Pelayanan terbaik untuk pelanggan terbaik</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group bg-white border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="inline-flex h-12 w-12 items-center justify-center rounded-full mb-3 transition-transform group-hover:scale-110"
                style={{ backgroundColor: f.color + "15" }}
              >
                <f.icon className="h-6 w-6" style={{ color: f.color }} strokeWidth={1.8} />
              </div>
              <h3 className="text-xs font-bold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-[10px] text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
