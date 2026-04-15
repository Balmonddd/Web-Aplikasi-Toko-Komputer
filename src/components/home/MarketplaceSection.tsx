"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Store, ChevronRight } from "lucide-react";

const marketplaces = [
  {
    name: "Tokopedia",
    bgImage: "/marketplaceLogo/Tokopedia.jpg",
    url: "https://tk.tokopedia.com/ZSHXvMRdP/",
  },
  {
    name: "Shopee",
    bgImage: "/marketplaceLogo/Shoppe.png",
    url: "https://id.shp.ee/5nhKKs3N",
  },
];

export default function MarketplaceSection() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-1 h-7 bg-red-600 rounded-full" />
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-red-600" />
            <h2 className="text-base font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Marketplace
            </h2>
          </div>
        </div>
        <Link href="#" className="text-red-600 text-xs font-semibold flex items-center gap-0.5 hover:text-red-700 transition-colors">
          Semua <ChevronRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm h-full">
        {/* Marketplaces grid */}
        <div className="grid grid-cols-2 gap-3 h-full pb-2">
          {marketplaces.map((mp, i) => (
            <motion.div
              key={mp.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="h-full"
            >
              <Link href={mp.url} target="_blank" rel="noopener noreferrer" className="block h-full group">
                <div
                  className="rounded-xl border border-gray-200 overflow-hidden relative flex flex-col items-center justify-center transition-all group-hover:opacity-90 group-hover:scale-[1.02] cursor-pointer h-full"
                  style={{ minHeight: "90px" }}
                >
                  <div 
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url('${mp.bgImage}')` }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
