"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Zap } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

interface PromoProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
}

const promoProducts: PromoProduct[] = [
  {
    id: "p1",
    name: "PRIME A-[K] WHITE - PREMIUM GAMING CASE - FRONT & DUAL SIDE PANEL TEMPERED GLASS",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d8?w=400",
    price: 1690000,
    originalPrice: 1690000,
    discount: 0,
    rating: 5,
  },
  {
    id: "p2",
    name: "PRIME H-[Y] V2.0 BLACK - MODERN AESTHETIC DUAL CHAMBER ATX CASE - TEMPERED GLASS",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400",
    price: 1350000,
    originalPrice: 1650000,
    discount: 18,
    rating: 5,
  },
  {
    id: "p3",
    name: "PRIME H-[Y] V2.0 WHITE - MODERN AESTHETIC DUAL CHAMBER ATX CASE - TEMPERED GLASS",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400",
    price: 1350000,
    originalPrice: 1650000,
    discount: 18,
    rating: 5,
  },
  {
    id: "p4",
    name: "PRIME A-[Q] WHITE - PREMIUM GAMING CASE - FRONT & SIDE PANEL TEMPERED GLASS",
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400",
    price: 890000,
    originalPrice: 890000,
    discount: 0,
    rating: 5,
  },
  {
    id: "p5",
    name: "PRIME A-[Q] BLACK - PREMIUM GAMING CASE - FRONT & SIDE PANEL TEMPERED GLASS",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400",
    price: 870000,
    originalPrice: 870000,
    discount: 0,
    rating: 5,
  },
  {
    id: "p6",
    name: "CUBE GAMING PREMIUM RENVOR WHITE - ATX Gaming Case - Front & Left Side Tempered Glass",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400",
    price: 790000,
    originalPrice: 790000,
    discount: 0,
    rating: 5,
  },
];

function formatRupiah(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

export default function PromoSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { addItem, openCart } = useCartStore();

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll);
    return () => el?.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <section className="py-6 px-4">
      <div className="mx-auto max-w-[1400px]">
        {/* Black container */}
        <div className="bg-black rounded-[10px] overflow-hidden shadow-lg">
          {/* Header with golden "MUMPUNG TURUN HARGA" */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between">
            <h2 className="gold-text text-2xl sm:text-3xl font-black uppercase tracking-wide" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              🔥 MUMPUNG TURUN HARGA 🔥
            </h2>
            <Link
              href="/products?sale=true"
              className="text-white border border-white/60 rounded px-3 py-1 text-sm font-medium hover:bg-white/10 transition-colors shrink-0"
            >
              Selengkapnya
            </Link>
          </div>

          {/* Product cards container */}
          <div className="relative mx-4 mb-5 rounded-[10px] p-4 bg-white/5">
            {canScrollLeft && (
              <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors -ml-3">
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </button>
            )}
            {canScrollRight && (
              <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors -mr-3">
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </button>
            )}

            <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide scroll-snap-x pb-1">
              {promoProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="shrink-0 w-[200px] sm:w-[220px]"
                >
                  <div 
                    onClick={() => {
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: 1,
                        stock: 10,
                        slug: product.id,
                      });
                      openCart();
                    }}
                    className="block cursor-pointer"
                  >
                    <div className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      {/* Header: logo + stars + discount */}
                      <div className="flex items-center justify-between px-2 py-1.5 bg-white border-b border-gray-100">
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-red-600" />
                          <span className="text-[9px] font-bold text-gray-600">Makassar Xtream</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star key={j} className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        {product.discount > 0 && (
                          <span className="text-[9px] font-bold text-white bg-red-500 rounded px-1 py-0.5">
                            -{product.discount}%
                          </span>
                        )}
                      </div>

                      {/* Product image */}
                      <div className="relative aspect-square bg-white p-2">
                        <Image src={product.image} alt={product.name} fill className="object-contain p-2" sizes="220px" />
                        {/* Stars at bottom-right */}
                        <div className="absolute bottom-1 right-1 flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-yellow-400 text-yellow-400 drop-shadow" />
                          ))}
                        </div>
                      </div>

                      {/* Green tagline */}
                      <div className="bg-gradient-to-r from-green-600 to-green-500 px-2 py-1">
                        <p className="text-[7px] font-bold text-white text-center tracking-widest uppercase">
                          Best Price, Best Service, Best Quality
                        </p>
                      </div>

                      {/* Info */}
                      <div className="p-2.5">
                        <h3 className="text-[11px] font-semibold text-gray-900 line-clamp-2 leading-tight mb-2 min-h-[28px] uppercase">
                          {product.name}
                        </h3>
                        {/* Badges */}
                        <div className="flex gap-1 mb-1.5">
                          <span className="bg-green-600 text-white text-[8px] px-1.5 py-0.5 rounded font-bold">Ready</span>
                          <span className="bg-purple-600 text-white text-[8px] px-1.5 py-0.5 rounded font-bold">Best Seller!!!</span>
                        </div>
                        {/* Price */}
                        {product.discount > 0 ? (
                          <p className="text-[10px] text-gray-400 mb-0.5">
                            Normal <span className="line-through">{formatRupiah(product.originalPrice)}</span>
                            <span className="ml-1 text-[9px] font-bold text-white bg-red-500 rounded px-1 py-0.5">-{product.discount}%</span>
                          </p>
                        ) : (
                          <p className="text-[10px] text-gray-400 mb-0.5">Normal</p>
                        )}
                        <p className="text-sm font-bold text-green-600">{formatRupiah(product.price)}</p>

                        {/* Marketplace icons */}
                        <div className="flex items-center gap-1 mt-2 pt-1.5 border-t border-gray-100">
                          <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center" title="WhatsApp">
                            <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                          </div>
                          {["bg-green-600", "bg-orange-500"].map((bg, k) => (
                            <div key={k} className={`h-6 w-6 rounded-full ${bg} flex items-center justify-center`} title={k === 0 ? "Tokopedia" : "Shopee"}>
                              <span className="text-[7px] text-white font-bold">{["T", "S"][k]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
