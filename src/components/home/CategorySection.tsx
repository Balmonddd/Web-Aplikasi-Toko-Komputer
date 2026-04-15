"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Monitor, Laptop, Cpu, CircuitBoard, MonitorSpeaker,
  HardDrive, Database, MemoryStick, Plug, Box,
  Keyboard, Gamepad2, Disc3, Fan, Printer,
  Code2, Usb, CreditCard, Battery, Network,
  MonitorDot, Server, Headphones, Projector, Volume2,
  Speaker, Wrench, Archive, Smartphone, TabletSmartphone,
  ChevronRight,
} from "lucide-react";

interface CategoryItem {
  name: string;
  slug: string;
  icon: React.ElementType;
  bgColor: string;
  count: number;
}

const categories: CategoryItem[] = [
  { name: "PC Ready", slug: "pc-ready", icon: Monitor, bgColor: "#22a91f", count: 856 },
  { name: "Notebook", slug: "notebook", icon: Laptop, bgColor: "#e12121", count: 1281 },
  { name: "Processor", slug: "processor", icon: Cpu, bgColor: "#8b5cf6", count: 254 },
  { name: "Motherboard", slug: "motherboard", icon: CircuitBoard, bgColor: "#22a91f", count: 642 },
  { name: "VGA", slug: "vga", icon: MonitorSpeaker, bgColor: "#8b5cf6", count: 521 },
  { name: "Hard Drive", slug: "hard-drive", icon: HardDrive, bgColor: "#f47920", count: 419 },
  { name: "SSD", slug: "ssd", icon: Database, bgColor: "#e12121", count: 621 },
  { name: "RAM", slug: "ram", icon: MemoryStick, bgColor: "#22a91f", count: 648 },
  { name: "PSU", slug: "psu", icon: Plug, bgColor: "#e12121", count: 527 },
  { name: "Casing", slug: "casing", icon: Box, bgColor: "#8b5cf6", count: 1192 },
  { name: "LCD", slug: "lcd", icon: MonitorDot, bgColor: "#8b5cf6", count: 735 },
  { name: "Keyboard", slug: "keyboard", icon: Keyboard, bgColor: "#0ea5e9", count: 1567 },
  { name: "Gaming Chair", slug: "gaming-chair", icon: Gamepad2, bgColor: "#f47920", count: 111 },
  { name: "Optical", slug: "optical", icon: Disc3, bgColor: "#8b5cf6", count: 10 },
  { name: "Cooler", slug: "cooler", icon: Fan, bgColor: "#0ea5e9", count: 1367 },
  { name: "Printer", slug: "printer", icon: Printer, bgColor: "#f47920", count: 793 },
  { name: "Software", slug: "software", icon: Code2, bgColor: "#22a91f", count: 32 },
  { name: "Flash Drive", slug: "flash-drive", icon: Usb, bgColor: "#22a91f", count: 214 },
  { name: "Memory Card", slug: "memory-card", icon: CreditCard, bgColor: "#e12121", count: 153 },
  { name: "UPS", slug: "ups", icon: Battery, bgColor: "#22a91f", count: 441 },
  { name: "Networking", slug: "networking", icon: Network, bgColor: "#0ea5e9", count: 1256 },
  { name: "All In One", slug: "all-in-one", icon: Monitor, bgColor: "#e12121", count: 346 },
  { name: "Server", slug: "server", icon: Server, bgColor: "#0ea5e9", count: 266 },
  { name: "Headset", slug: "headset", icon: Headphones, bgColor: "#22a91f", count: 485 },
  { name: "Projector", slug: "projector", icon: Projector, bgColor: "#0ea5e9", count: 2 },
  { name: "Soundcard", slug: "soundcard", icon: Volume2, bgColor: "#e31e7a", count: 120 },
  { name: "Speaker", slug: "speaker", icon: Speaker, bgColor: "#f47920", count: 340 },
  { name: "Accessories", slug: "accessories", icon: Wrench, bgColor: "#f47920", count: 1841 },
  { name: "Drawer", slug: "drawer", icon: Archive, bgColor: "#8b5cf6", count: 89 },
  { name: "Gadget", slug: "gadget", icon: Smartphone, bgColor: "#8b5cf6", count: 459 },
  { name: "Notebook Acc", slug: "notebook-acc", icon: TabletSmartphone, bgColor: "#e12121", count: 659 },
];

export default function CategorySection() {
  return (
    <section className="py-8 px-4">
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-red-600 rounded-full" />
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Shop by Categories
            </h2>
          </div>
          <Link
            href="/products"
            className="text-red-600 hover:text-red-700 text-sm font-semibold flex items-center gap-1 transition-colors"
          >
            Lihat Semua
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-x-4 gap-y-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.015, duration: 0.3 }}
              >
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="group flex flex-col items-center gap-2 text-center cursor-pointer"
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 shadow-md group-hover:shadow-lg"
                    style={{ backgroundColor: cat.bgColor }}
                  >
                    <cat.icon
                      className="h-7 w-7 text-white"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800 group-hover:text-red-600 transition-colors leading-tight">
                      {cat.name}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {cat.count.toLocaleString()} Products
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
