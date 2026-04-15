import HeroBanner from "@/components/home/HeroBanner";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategorySection from "@/components/home/CategorySection";
import PromoSection from "@/components/home/PromoSection";
import BrandsSection from "@/components/home/BrandsSection";
import MarketplaceSection from "@/components/home/MarketplaceSection";
import GamingGearBanner from "@/components/home/GamingGearBanner";
import TrustBadges from "@/components/home/TrustBadges";
import prisma from "@/lib/prisma";

async function getFeaturedProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { featured: true, isActive: true },
      include: { category: { select: { name: true } } },
      take: 10,
      orderBy: { createdAt: "desc" },
    });
    if (products.length > 0) return products;
    throw new Error("Empty DB");
  } catch {
    return [
      { id: "1", name: "ASUS ROG STRIX RTX 4070 Ti SUPER 16GB GDDR6X OC", slug: "asus-rog-rtx4070ti", description: "VGA Gaming", price: 12999000, comparePrice: 14999000, stock: 15, images: ["https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600"], categoryId: "c1", category: { name: "VGA" }, featured: true, isActive: true },
      { id: "2", name: "AMD Ryzen 9 9950X 16-Core 32-Thread Desktop Processor", slug: "amd-ryzen9-9950x", description: "Processor", price: 10499000, comparePrice: 12499000, stock: 8, images: ["https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600"], categoryId: "c2", category: { name: "Processor" }, featured: true, isActive: true },
      { id: "3", name: "CORSAIR VENGEANCE DDR5 32GB (2x16GB) 6000MHz CL36", slug: "corsair-ddr5-32gb", description: "RAM", price: 2299000, comparePrice: 2799000, stock: 30, images: ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"], categoryId: "c3", category: { name: "RAM" }, featured: true, isActive: true },
      { id: "4", name: "Samsung 990 PRO 2TB NVMe M.2 SSD PCIe 4.0", slug: "samsung-990pro-2tb", description: "SSD", price: 3599000, comparePrice: 4199000, stock: 20, images: ["https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600"], categoryId: "c4", category: { name: "SSD" }, featured: true, isActive: true },
      { id: "5", name: "1STPLAYER GAMING CHAIR DK1 - BLACK RED - All Steel", slug: "1stplayer-dk1-red", description: "Gaming Chair", price: 2150000, comparePrice: 2500000, stock: 12, images: ["https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600"], categoryId: "c5", category: { name: "Gaming Chair" }, featured: true, isActive: true },
      { id: "6", name: "ASUS TUF Gaming B760M-PLUS WIFI DDR5 Motherboard", slug: "asus-tuf-b760m", description: "Motherboard", price: 3299000, comparePrice: 3799000, stock: 18, images: ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"], categoryId: "c6", category: { name: "Motherboard" }, featured: true, isActive: true },
      { id: "7", name: "CORSAIR 4000D Airflow Mid-Tower ATX PC Case - Black", slug: "corsair-4000d-black", description: "Casing", price: 1150000, comparePrice: 1350000, stock: 25, images: ["https://images.unsplash.com/photo-1587202372775-e229f172b9d8?w=600"], categoryId: "c7", category: { name: "Casing" }, featured: true, isActive: true },
      { id: "8", name: "MSI MAG CORELIQUID E360 AIO Liquid CPU Cooler ARGB", slug: "msi-coreliquid-e360", description: "Cooler", price: 1750000, comparePrice: 2100000, stock: 10, images: ["https://images.unsplash.com/photo-1587202372775-e229f172b9d8?w=600"], categoryId: "c8", category: { name: "Cooler" }, featured: true, isActive: true },
    ];
  }
}

export default async function HomePage() {
  const featuredProductsRaw = await getFeaturedProducts();
  
  const featuredProducts = featuredProductsRaw.map((p) => ({
    ...p,
    images: (Array.isArray(p.images) ? p.images : []) as string[],
  }));

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Banner Slider + Ticker */}
      <HeroBanner />

      {/* Shop by Categories */}
      <CategorySection />

      {/* Promo "Mumpung Turun Harga" */}
      <PromoSection />

      {/* Trust Badges / Keunggulan */}
      <TrustBadges />

      {/* Gaming Gear Banner */}
      <GamingGearBanner />

      {/* Featured Products */}
      <FeaturedProducts products={featuredProducts} />

      {/* Official Brands + Marketplace — SIDE BY SIDE */}
      <section className="py-6 px-4">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BrandsSection />
            <MarketplaceSection />
          </div>
        </div>
      </section>
    </div>
  );
}

