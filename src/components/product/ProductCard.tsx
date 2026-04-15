"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Eye, Zap } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice?: number | null;
    images: string[];
    stock: number;
    category?: { name: string };
  };
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, openCart } = useCartStore();
  const discount = product.comparePrice
    ? getDiscountPercentage(product.price, product.comparePrice)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      quantity: 1,
      stock: product.stock,
      slug: product.slug,
    });
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <div onClick={handleAddToCart} className="group block cursor-pointer">
        <div className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1" style={{ borderTop: "3px solid #d41920" }}>
          {/* Card Header - Store logo + stars + discount badge (like EnterKomputer) */}
          <div className="flex items-center justify-between px-2.5 py-1.5 bg-white border-b border-gray-100">
            <div className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-red-600" />
              <span className="text-[10px] font-bold text-gray-600">Makassar Xtream Computer</span>
            </div>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className="h-3 w-3 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            {discount > 0 && (
              <span className="text-[10px] font-bold text-white bg-red-500 rounded px-1.5 py-0.5">
                -{discount}%
              </span>
            )}
          </div>

          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-white">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-50">
                <ShoppingCart className="h-12 w-12 text-gray-200" />
              </div>
            )}

            {/* Quick actions */}
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/20 group-hover:opacity-100">
              <Link href={`/products/${product.slug}`} onClick={(e) => e.stopPropagation()}>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-lg hover:bg-red-500 hover:text-white transition-colors">
                  <Eye className="h-4 w-4" />
                </motion.div>
              </Link>
              {product.stock > 0 && (
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={handleAddToCart} className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 transition-colors">
                  <ShoppingCart className="h-4 w-4" />
                </motion.button>
              )}
            </div>

            {/* Sold out */}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-gray-800 text-white px-4 py-1.5 rounded-full text-sm font-bold">Habis</span>
              </div>
            )}

            {/* Stars at bottom-right of image - like EnterKomputer */}
            <div className="absolute bottom-2 right-2 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400 drop-shadow-md" />
              ))}
            </div>
          </div>

          {/* Green tagline bar - like EnterKomputer */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 px-2 py-1">
            <p className="text-[8px] font-bold text-white text-center tracking-widest uppercase">
              Best Price, Best Service, Best Quality
            </p>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3 className="font-semibold text-xs text-gray-900 line-clamp-2 mb-2 leading-snug min-h-[32px] group-hover:text-red-600 transition-colors uppercase">
              {product.name}
            </h3>

            {/* Badges - Ready (green) + Best Seller (purple) like EnterKomputer */}
            <div className="flex gap-1.5 mb-2 flex-wrap">
              {product.stock > 0 && (
                <span className="inline-block bg-green-600 text-white text-[9px] px-2 py-0.5 rounded font-bold">
                  Ready
                </span>
              )}
              {discount > 5 && (
                <span className="inline-block bg-purple-600 text-white text-[9px] px-2 py-0.5 rounded font-bold">
                  Best Seller!!!
                </span>
              )}
            </div>

            {/* Price - EnterKomputer uses "Normal" label + green price */}
            <div className="space-y-0.5">
              {product.comparePrice && product.comparePrice > product.price ? (
                <p className="text-[11px] text-gray-400">
                  Normal <span className="line-through">{formatPrice(product.comparePrice)}</span>
                  <span className="ml-1.5 text-[10px] font-bold text-white bg-red-500 rounded px-1 py-0.5">
                    -{discount}%
                  </span>
                </p>
              ) : (
                <p className="text-[11px] text-gray-400">Normal</p>
              )}
              <p className="text-sm font-bold text-green-600">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Marketplace icons at bottom - like EnterKomputer (WhatsApp, Tokopedia, Shopee) */}
            <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-gray-100">
              {/* WhatsApp */}
              <div className="h-7 w-7 rounded-full bg-green-500 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform" title="WhatsApp">
                <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.625-1.21A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.389 0-4.59-.832-6.32-2.223l-.362-.291-2.748.72.735-2.687-.32-.507A9.958 9.958 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
              </div>
              {/* Tokopedia */}
              <div className="h-7 w-7 rounded-full bg-green-600 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform" title="Tokopedia">
                <span className="text-white text-[8px] font-black">T</span>
              </div>
              {/* Shopee */}
              <div className="h-7 w-7 rounded-full bg-orange-500 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform" title="Shopee">
                <span className="text-white text-[8px] font-black">S</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
