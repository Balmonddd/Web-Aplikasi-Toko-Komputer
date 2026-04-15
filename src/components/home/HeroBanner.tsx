"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Types
interface BannerData {
  id: string | number;
  image: string;
  link: string;
  alt?: string;
}

// Data
const mainBanners: BannerData[] = [
  { id: 1, image: "/images/banners/pc.jpg", link: "/products?category=pc-rakitan", alt: "PC Gaming Setup" },
  { id: 2, image: "/images/banners/laptop.jpg", link: "/products?category=notebook", alt: "Laptop Workstation" },
  { id: 3, image: "/images/banners/monitor.jpg", link: "/products?category=lcd", alt: "Monitor Gaming 4K" },
  { id: 4, image: "/images/banners/Banner 1.png", link: "/products?category=lcd", alt: "banner 1" },
  { id: 5, image: "/images/banners/Banner1.1.png", link: "/products?category=lcd", alt: "banner 1.1" },
];

const topSideBanners: BannerData[] = [
  { id: 1, image: "/images/banners/banner 2.jpeg", link: "/products", alt: "Banner Promo 1" },
  { id: 2, image: "/images/banners/Banner.2.2.jpeg", link: "/products", alt: "Banner Promo 2" },
];


const bottomSideBanners: BannerData[] = [
  { id: 1, image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80", link: "/products?category=motherboard" },
  { id: 2, image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&q=80", link: "/products?category=ram" },
];

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

// Reusable Carousel Component
function Carousel({ items, aspectRatio, autoPlayMs = 5000, priority = false, roundedClass = "rounded-2xl" }: { items: BannerData[], aspectRatio: string, autoPlayMs?: number, priority?: boolean, roundedClass?: string }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), autoPlayMs);
    return () => clearInterval(timer);
  }, [paginate, autoPlayMs]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d < 0 ? "100%" : "-100%", opacity: 0 }),
  };

  const item = items[current];

  return (
    <div className={`relative w-full overflow-hidden ${roundedClass} bg-gray-100 shadow-sm group`} style={{ aspectRatio }}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={item.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) paginate(1);
            else if (swipe > swipeConfidenceThreshold) paginate(-1);
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <Link href={item.link} draggable={false} className="block w-full h-full">
            <Image
              src={item.image}
              alt={item.alt || `Promo Banner ${item.id}`}
              fill
              priority={priority && current === 0}
              className="object-contain object-center pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 75vw"
              quality={90}
            />
          </Link>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows (visible on hover) */}
      <button
        onClick={(e) => { e.preventDefault(); paginate(-1); }}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-white/50 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-sm"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); paginate(1); }}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-white/50 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-sm"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 sm:gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.preventDefault();
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-4 sm:w-6 bg-white" : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HeroBanner() {
  return (
    <section className="py-6 px-4">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-4">
          
          {/* Main Slider - Left (approx 75%) */}
          <div className="w-full lg:w-[75%] relative">
            <Carousel items={mainBanners} aspectRatio="16/9" autoPlayMs={6000} priority={true} />
          </div>

          {/* Side Banners - Right (approx 25% on desktop, full row on mobile) */}
          <div className="flex flex-row lg:flex-col gap-3 sm:gap-4 w-full lg:w-[25%] shrink-0 h-full">
            <div className="flex-1 w-1/2 lg:w-full relative">
              <Carousel items={topSideBanners} aspectRatio="1/1" autoPlayMs={5000} />
            </div>
            {/* Banner 3 */}
            <div className="flex-1 w-1/2 lg:w-full relative">
              <Carousel items={bottomSideBanners} aspectRatio="1/1" autoPlayMs={5500} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

