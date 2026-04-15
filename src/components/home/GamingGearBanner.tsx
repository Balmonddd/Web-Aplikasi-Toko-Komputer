"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const gearCategories = [
  { name: "Keyboard", image: "/gear/Keyboard.jpg", color: "#ff4444" },
  { name: "Headset", image: "/gear/headset.jpg", color: "#ffcc00" },
  { name: "Monitor", image: "/gear/Monitor.jpg", color: "#00aaff" },
  { name: "Mouse", image: "/gear/Mouse.jpg", color: "#00ff88" },
  { name: "Speaker", image: "/gear/Speaker.jpg", color: "#ff6600" },
  { name: "Kursi", image: "/gear/KursiGaming.jpg", color: "#ff66cc" },
];

export default function GamingGearBanner() {
  return (
    <section className="py-6 px-4">
      <div className="mx-auto max-w-[1400px]">
        {/* Dark gaming banner — like EnterKomputer's "Gaming Gear" section */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-xl">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
          </div>

          {/* Top badge */}
          <div className="relative z-10 pt-6 pb-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2"
            >
              <Zap className="h-8 w-8 text-red-600" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  GAMING <span className="text-gradient">GEAR</span>
                </h2>
              </div>
            </motion.div>
          </div>

          {/* Gear grid */}
          <div className="relative z-10 flex flex-wrap justify-center gap-4 sm:gap-8 px-6 pb-8">
            {gearCategories.map((gear, i) => (
              <motion.div
                key={gear.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  href={`/products?category=${gear.name.toLowerCase()}`}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <div className="relative">
                    {/* Neon glow effect */}
                    <div
                      className="absolute inset-0 rounded-2xl blur-md opacity-30 group-hover:opacity-60 transition-opacity"
                      style={{ backgroundColor: gear.color }}
                    />
                    {/* Icon container */}
                    <div
                      className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-white border shadow-lg overflow-hidden p-1 sm:p-2 transition-all duration-300 group-hover:scale-110"
                      style={{ borderColor: gear.color + "40" }}
                    >
                      <img
                        src={gear.image}
                        alt={gear.name}
                        className="w-full h-full object-contain transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {gear.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Bottom trust badges */}
          <div className="relative z-10 border-t border-gray-700/50 px-6 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-12">
            {[
              { label: "LANGSUNG DIKIRIM", sub: "*Pembelian online" },
              { label: "GARANSI TERJAMIN", sub: "Produk original" },
              { label: "HARGA TERMURAH", sub: "Jaminan harga" },
              { label: "BARANG BERKUALITAS", sub: "Baru & original" },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <p className="text-xs sm:text-sm font-black text-white">{badge.label}</p>
                <p className="text-[10px] text-gray-400">{badge.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
