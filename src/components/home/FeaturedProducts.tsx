"use client";

import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

interface FeaturedProductsProps {
  products: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice: number | null;
    images: string[];
    stock: number;
    category: { name: string };
  }[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-8 px-4">
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-red-600 rounded-full" />
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Produk Unggulan
              </h2>
            </div>
          </div>
          <Link
            href="/products?featured=true"
            className="text-red-600 hover:text-red-700 text-sm font-semibold flex items-center gap-1 transition-colors"
          >
            Selengkapnya
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
