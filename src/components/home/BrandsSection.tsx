"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, ChevronRight } from "lucide-react";

const brands = [
  { name: "ASUS", logo: "/brands/Asus.jpg", initials: "AS" },
  { name: "NVIDIA", logo: "/brands/nvidia.png", initials: "NV" },
  { name: "MSI", logo: "/brands/MSI.jpg", initials: "MS" },
  { name: "TFORCE", logo: "/brands/Tforce.jpg", initials: "TF" },
  { name: "GALAX", logo: "/brands/Galax.jpg", initials: "GX" },
  { name: "COLORFUL", logo: "/brands/colorful.png", initials: "CF" },
  { name: "ADATA", logo: "/brands/adata.png", initials: "AD" },
  { name: "GIGABYTE", logo: "/brands/Gigabyte-logo.jpg", initials: "GB" },
  { name: "1STPLAYER", logo: "/brands/1stplayer.png", initials: "1P" },
  { name: "FANTECH", logo: "/brands/Fantech.png", initials: "FT" },
];

export default function BrandsSection() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-1 h-7 bg-red-600 rounded-full" />
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-red-600" />
            <h2 className="text-base font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Official Brands
            </h2>
          </div>
        </div>
        <Link href="/products" className="text-red-600 text-xs font-semibold flex items-center gap-0.5 hover:text-red-700 transition-colors">
          Semua <ChevronRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm h-full">
        <div className="grid grid-cols-5 gap-4">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
            >
              <Link
                href={`/products?brand=${brand.name.toLowerCase()}`}
                className="group flex flex-col items-center gap-2"
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 shadow-sm group-hover:shadow-md overflow-hidden ${brand.logo ? 'bg-white p-1.5 border border-gray-100' : 'bg-gray-900 group-hover:bg-red-600 border border-transparent'}`}>
                  {brand.logo ? (
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-white text-[10px] font-black tracking-tight text-center leading-tight">
                      {brand.initials}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold text-gray-600 group-hover:text-red-600 transition-colors text-center leading-tight">
                  {brand.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
