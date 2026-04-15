"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  LogOut,
  Package,
  LayoutDashboard,
  ChevronDown,
  HelpCircle,
  ClipboardList,
  Cpu,
  Monitor,
  Laptop,
  Keyboard,
  Usb,
  Server,
  MonitorDot,
  Headphones,
  Printer,
  Network,
  Battery,
  Gamepad2,
  PenTool,
  Box,
  CircuitBoard,
  ChevronRight,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useCartStore } from "@/store/cart-store";

/* ── Kategori Belanja data (matching EnterKomputer screenshot) ── */
const kategori = [
  { label: "Komponen PC", icon: Cpu, slug: "komponen-pc", isNew: false },
  { label: "PC Ready", icon: Monitor, slug: "pc-ready", isNew: true },
  { label: "Notebook & Accessories", icon: Laptop, slug: "notebook", isNew: false },
  { label: "Computer Accessories", icon: Keyboard, slug: "accessories", isNew: false },
  { label: "Flash Drive & Memory Card", icon: Usb, slug: "flash-drive", isNew: false },
  { label: "Server", icon: Server, slug: "server", isNew: false },
  { label: "AIO & PC Branded", icon: MonitorDot, slug: "all-in-one", isNew: false },
  { label: "Headset & Audio", icon: Headphones, slug: "headset", isNew: false },
  { label: "Printer & Catridge", icon: Printer, slug: "printer", isNew: false },
  { label: "Networking", icon: Network, slug: "networking", isNew: false },
  { label: "UPS & Stabilizer", icon: Battery, slug: "ups", isNew: false },
  { label: "Gaming Chair", icon: Gamepad2, slug: "gaming-chair", isNew: false },
  { label: "Digital Drawing Tablet", icon: PenTool, slug: "gadget", isNew: false },
  { label: "PC Rakitan", icon: Box, slug: "pc-rakitan", isNew: false },
  { label: "Motherboard", icon: CircuitBoard, slug: "motherboard", isNew: false },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { items, toggleCart } = useCartStore();

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const isAdmin = session?.user?.role === "ADMIN";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
      setSearchQuery("");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Top Bar */}
        <div className="bg-red-600 text-white text-xs py-1.5 px-4">
          <div className="mx-auto max-w-[1400px] flex items-center justify-between">
            <span className="font-medium">
              Welcome to Makassar Xtream Computer - Buka Setiap Hari, 10:00-21:00 WITA
            </span>
            <div className="hidden sm:flex items-center gap-4">
              <Link href="#" className="hover:text-yellow-300 transition-colors flex items-center gap-1">
                <HelpCircle className="h-3 w-3" />
                Cara Berbelanja
              </Link>
              <span className="text-white/40">|</span>
              <a href="/orders" className="hover:text-yellow-300 transition-colors flex items-center gap-1">
                <ClipboardList className="h-3 w-3" />
                Cek Status Pesanan
              </a>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <nav className="bg-white border-b border-gray-200 shadow-sm">
          <div className="mx-auto max-w-[1400px] px-4">
            <div className="flex h-14 items-center gap-4">
              {/* Hamburger Menu */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Menu"
              >
                <Menu className="h-6 w-6" />
              </button>

              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                <img src="/gear/logo.png" alt="Makassar Xtream" className="h-10 w-10 sm:h-12 sm:w-12 object-cover rounded-full shadow-sm" />
                <span className="block font-display text-base sm:text-xl font-extrabold tracking-tight">
                  <span className="text-red-600">MAKASSAR</span>{" "}
                  <span className="text-gray-800">XTREAM</span>
                </span>
              </Link>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl ml-4">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari laptop gaming"
                    className="w-full h-10 pl-4 pr-12 rounded-full border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-500 transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 h-8 w-8 rounded-full bg-red-600 flex items-center justify-center text-white hover:bg-red-700 transition-all"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Right Actions */}
              <div className="flex items-center gap-3 ml-auto">
                {/* Mobile search */}
                <Link href="/products" className="md:hidden p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Search">
                  <Search className="h-5 w-5" />
                </Link>

                {/* Rakit PC icon */}
                <Link href="/products?category=pc-ready" className="hidden sm:flex flex-col items-center gap-0.5 p-1.5 text-gray-500 hover:text-red-600 transition-colors">
                  <div className="relative">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8M12 17v4" />
                    </svg>
                  </div>
                  <span className="text-[9px] font-bold text-red-600 leading-none uppercase">Rakit PC</span>
                </Link>

                {/* Cart */}
                <button onClick={toggleCart} className="relative flex flex-col items-center gap-0.5 p-1.5 text-gray-500 hover:text-red-600 transition-colors" aria-label="Cart">
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6" />
                    {itemCount > 0 && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                        {itemCount > 99 ? "99+" : itemCount}
                      </motion.span>
                    )}
                  </div>
                </button>

                {/* User / Auth */}
                {session ? (
                  <div className="relative">
                    <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 p-1.5 text-gray-500 hover:text-red-600 transition-colors">
                      <User className="h-6 w-6" />
                      <ChevronDown className="h-3.5 w-3.5 hidden sm:block" />
                    </button>
                    <AnimatePresence>
                      {userMenuOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                          <motion.div initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }} transition={{ duration: 0.15 }} className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                            <div className="px-3 py-2 border-b border-gray-100 mb-1">
                              <p className="text-sm font-medium truncate">{session.user?.name}</p>
                              <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                            </div>
                            <a href="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-gray-100 transition-colors">
                              <Package className="h-4 w-4" /> Pesanan Saya
                            </a>
                            {isAdmin && (
                              <Link href="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-gray-100 transition-colors">
                                <LayoutDashboard className="h-4 w-4" /> Admin Dashboard
                              </Link>
                            )}
                            <button onClick={() => signOut()} className="flex w-full items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-red-600 transition-colors">
                              <LogOut className="h-4 w-4" /> Keluar
                            </button>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link href="/login" className="flex items-center gap-1.5 p-1.5 text-gray-500 hover:text-red-600 transition-colors">
                    <User className="h-6 w-6" />
                    <span className="hidden sm:block text-sm leading-tight">
                      <span className="block text-[10px] text-gray-400">Masuk</span>
                      <span className="block text-xs font-semibold">Daftar</span>
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* ══════════════════════════════════════════════════════════
          KATEGORI BELANJA — Slide-in Sidebar (like EnterKomputer)
         ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] bg-black/50"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 z-[70] h-full w-[320px] max-w-[85vw] bg-white shadow-2xl flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                <Link href="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2.5">
                  <img src="/gear/logo.png" alt="Makassar Xtream" className="h-10 w-10 object-cover rounded-full shadow-sm" />
                  <span className="font-display text-base font-extrabold tracking-tight">
                    <span className="text-red-600">MAKASSAR</span>{" "}
                    <span className="text-gray-800">XTREAM</span>
                  </span>
                </Link>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile search (inside sidebar) */}
              <div className="px-5 py-3 border-b border-gray-100 md:hidden">
                <form onSubmit={(e) => { handleSearch(e); setSidebarOpen(false); }}>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari laptop gaming"
                      className="w-full h-9 pl-3 pr-10 rounded-full border border-gray-300 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40"
                    />
                    <button type="submit" className="absolute right-1 top-1 h-7 w-7 rounded-full bg-red-600 flex items-center justify-center text-white">
                      <Search className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              </div>

              {/* Kategori Title */}
              <div className="px-5 pt-4 pb-2">
                <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider">
                  Kategori Belanja
                </h3>
              </div>

              {/* Kategori List — scrollable */}
              <nav className="flex-1 overflow-y-auto px-2 pb-4">
                {kategori.map((cat, i) => (
                  <motion.div
                    key={cat.slug}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.25 }}
                  >
                    <Link
                      href={`/products?category=${cat.slug}`}
                      onClick={() => setSidebarOpen(false)}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 transition-all duration-200"
                    >
                      <cat.icon className="h-5 w-5 text-gray-500 group-hover:text-red-600 transition-colors shrink-0" strokeWidth={1.5} />
                      <span className="text-sm text-gray-700 group-hover:text-red-600 font-medium transition-colors flex-1">
                        {cat.label}
                      </span>
                      {cat.isNew && (
                        <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                          New
                        </span>
                      )}
                      <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-red-400 transition-colors shrink-0" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Sidebar Footer */}
              <div className="border-t border-gray-200 px-5 py-4 bg-gray-50">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <Link href="#" className="hover:text-red-600 transition-colors">Cara Berbelanja</Link>
                  <span>•</span>
                  <a href="/orders" onClick={() => setSidebarOpen(false)} className="hover:text-red-600 transition-colors">Cek Pesanan</a>
                  <span>•</span>
                  <Link href="#" className="hover:text-red-600 transition-colors">Bantuan</Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
