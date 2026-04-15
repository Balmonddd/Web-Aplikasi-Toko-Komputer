import Link from "next/link";
import { Zap, Mail, MapPin, Phone, Clock, ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top gradient bar */}
      <div className="h-1 bg-red-600" />

      <div className="mx-auto max-w-[1400px] px-4">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <img src="/gear/logo.png" alt="Makassar Xtream Logo" className="h-12 w-12 object-cover rounded-full shadow-sm" />
              <div>
                <span className="block font-display text-lg font-extrabold text-white tracking-tight">
                  Makassar Xtream
                </span>
                <span className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                  Computer
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pusat penjualan komputer, laptop, PC gaming, dan aksesoris terlengkap di Makassar. Harga terbaik, pelayanan terbaik, kualitas terbaik.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Menu
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/products", label: "Semua Produk" },
                { href: "/products?sort=newest", label: "Produk Terbaru" },
                { href: "/products?featured=true", label: "Produk Unggulan" },
                { href: "/products?sale=true", label: "Promo" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="h-3 w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Bantuan
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/orders", label: "Lacak Pesanan" },
                { href: "#", label: "Kebijakan Pengiriman" },
                { href: "#", label: "Kebijakan Pengembalian" },
                { href: "#", label: "FAQ" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="h-3 w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Hubungi Kami
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-red-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  Makassar, Sulawesi Selatan, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-orange-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  info@makassarxtream.com
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-yellow-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  +62 812 3456 7890
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-green-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  Senin - Sabtu, 09:00 - 21:00 WITA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-700/50 py-6 sm:flex-row">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Makassar Xtream Computer. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Zap className="h-3 w-3 text-red-400" />
            Best Price, Best Service, Best Quality
          </div>
        </div>
      </div>
    </footer>
  );
}
