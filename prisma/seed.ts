import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.create({
    data: {
      name: "Admin WiLL Tech",
      email: "admin@willtech.id",
      password: adminPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin created:", admin.email);

  // Create customer
  const customerPassword = await bcrypt.hash("customer123", 12);
  const customer = await prisma.user.create({
    data: {
      name: "John Customer",
      email: "customer@example.com",
      password: customerPassword,
      role: "CUSTOMER",
    },
  });
  console.log("✅ Customer created:", customer.email);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Smartphones", slug: "smartphones" } }),
    prisma.category.create({ data: { name: "Laptops", slug: "laptops" } }),
    prisma.category.create({ data: { name: "Audio", slug: "audio" } }),
    prisma.category.create({ data: { name: "Wearables", slug: "wearables" } }),
    prisma.category.create({ data: { name: "Gaming", slug: "gaming" } }),
    prisma.category.create({ data: { name: "Cameras", slug: "cameras" } }),
    prisma.category.create({ data: { name: "PC Components", slug: "pc-components" } }),
  ]);
  console.log("✅ Categories created:", categories.length);

  const [smartphones, laptops, audio, wearables, gaming, cameras, pcComponents] = categories;

  // Create products
  const products = await Promise.all([
    // Smartphones
    prisma.product.create({
      data: {
        name: "Galaxy Ultra S26 5G",
        slug: "galaxy-ultra-s26-5g",
        description: "Flagship smartphone with 200MP camera, Snapdragon 8 Gen 4, 6.8 inch Dynamic AMOLED display, 5000mAh battery with fast charging. Experience the ultimate mobile technology.",
        price: 18999000,
        comparePrice: 21499000,
        stock: 25,
        images: ["https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600"],
        categoryId: smartphones.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "iPhone 16 Pro Max",
        slug: "iphone-16-pro-max",
        description: "Apple's most advanced iPhone with A18 Pro chip, 48MP camera system, titanium design, and all-day battery life. The pinnacle of smartphone innovation.",
        price: 22999000,
        comparePrice: 24999000,
        stock: 15,
        images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600"],
        categoryId: smartphones.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "Pixel 9 Pro",
        slug: "pixel-9-pro",
        description: "Google's AI-powered smartphone with Tensor G4 chip, Magic Eraser, and the best computational photography in any smartphone.",
        price: 14999000,
        stock: 30,
        images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600"],
        categoryId: smartphones.id,
        featured: false,
      },
    }),

    // Laptops
    prisma.product.create({
      data: {
        name: 'MacBook Pro 16" M4 Max',
        slug: "macbook-pro-16-m4-max",
        description: "The most powerful MacBook Pro ever with M4 Max chip, 48GB unified memory, 1TB SSD, Liquid Retina XDR display. Built for professionals who demand the best.",
        price: 42999000,
        comparePrice: 45999000,
        stock: 10,
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"],
        categoryId: laptops.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "ROG Zephyrus G16 RTX 4080",
        slug: "rog-zephyrus-g16-rtx4080",
        description: "Ultra-slim gaming laptop with Intel Core i9 14th Gen, RTX 4080, 32GB RAM, 2TB SSD, 240Hz OLED display. Gaming without compromise.",
        price: 35999000,
        stock: 8,
        images: ["https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600"],
        categoryId: laptops.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "ThinkPad X1 Carbon Gen 12",
        slug: "thinkpad-x1-carbon-gen12",
        description: "Business ultrabook with Intel Core Ultra 9, 32GB RAM, 1TB SSD, 14 inch 2.8K OLED display. The gold standard in business computing.",
        price: 28999000,
        stock: 12,
        images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"],
        categoryId: laptops.id,
        featured: false,
      },
    }),

    // Audio
    prisma.product.create({
      data: {
        name: "AirPods Pro 3rd Gen",
        slug: "airpods-pro-3rd-gen",
        description: "Premium wireless earbuds with H3 chip, adaptive audio, active noise cancellation, and personalized spatial audio. The most immersive listening experience.",
        price: 4299000,
        comparePrice: 4799000,
        stock: 50,
        images: ["https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"],
        categoryId: audio.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "Sony WH-1000XM6",
        slug: "sony-wh-1000xm6",
        description: "Industry-leading noise canceling headphones with 40-hour battery life, LDAC support, multipoint connection, and plush comfort for all-day wear.",
        price: 5499000,
        stock: 20,
        images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600"],
        categoryId: audio.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "JBL Charge 6 Speaker",
        slug: "jbl-charge-6-speaker",
        description: "Portable Bluetooth speaker with 30-hour playtime, IP67 waterproof, powerful bass radiator, and built-in power bank to charge your devices.",
        price: 2799000,
        stock: 35,
        images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"],
        categoryId: audio.id,
        featured: false,
      },
    }),

    // Wearables
    prisma.product.create({
      data: {
        name: "Apple Watch Ultra 3",
        slug: "apple-watch-ultra-3",
        description: "The most capable Apple Watch with precision dual-frequency GPS, 72-hour battery life, titanium case, and advanced health monitoring sensors.",
        price: 13999000,
        comparePrice: 14999000,
        stock: 18,
        images: ["https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600"],
        categoryId: wearables.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "Galaxy Watch 7 Classic",
        slug: "galaxy-watch-7-classic",
        description: "Premium smartwatch with rotating bezel, BioActive sensor, sleep tracking, body composition analysis, and up to 5 days battery life.",
        price: 5999000,
        stock: 22,
        images: ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600"],
        categoryId: wearables.id,
        featured: false,
      },
    }),

    // Gaming
    prisma.product.create({
      data: {
        name: "PlayStation 5 Pro",
        slug: "playstation-5-pro",
        description: "Next-gen gaming console with enhanced GPU, 2TB SSD, ray tracing, 8K output support, and PlayStation VR2 compatibility. The ultimate gaming experience.",
        price: 10999000,
        comparePrice: 12499000,
        stock: 5,
        images: ["https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600"],
        categoryId: gaming.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "Razer DeathAdder V3 Pro",
        slug: "razer-deathadder-v3-pro",
        description: "Ergonomic wireless gaming mouse with Focus Pro 30K sensor, 90-hour battery, HyperSpeed wireless, and ultra-lightweight 63g design.",
        price: 2199000,
        stock: 40,
        images: ["https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"],
        categoryId: gaming.id,
        featured: false,
      },
    }),
    prisma.product.create({
      data: {
        name: "Corsair K100 RGB Keyboard",
        slug: "corsair-k100-rgb-keyboard",
        description: "Flagship mechanical keyboard with CORSAIR OPX switches, iCUE wheel, 44-zone RGB, 4000Hz polling rate, and aircraft-grade aluminum frame.",
        price: 3799000,
        stock: 15,
        images: ["https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600"],
        categoryId: gaming.id,
        featured: false,
      },
    }),

    // Cameras
    prisma.product.create({
      data: {
        name: "Sony A7 IV Mirrorless",
        slug: "sony-a7-iv-mirrorless",
        description: "Full-frame mirrorless camera with 33MP sensor, BIONZ XR processor, 4K 60fps video, real-time Eye AF, and 5-axis stabilization.",
        price: 32999000,
        stock: 7,
        images: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"],
        categoryId: cameras.id,
        featured: false,
      },
    }),
    prisma.product.create({
      data: {
        name: "GoPro HERO 13 Black",
        slug: "gopro-hero-13-black",
        description: "Action camera with 5.3K60 video, 27MP photos, HyperSmooth 7.0 stabilization, waterproof to 10m, and GPS. Capture every adventure.",
        price: 7999000,
        comparePrice: 8999000,
        stock: 28,
        images: ["https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=600"],
        categoryId: cameras.id,
        featured: false,
      },
    }),

    // PC Components
    prisma.product.create({
      data: {
        name: "Intel Core i9-14900K",
        slug: "intel-core-i9-14900k",
        description: "24-Core (8P+16E) Desktop Processor up to 6.0 GHz. The ultimate processor for gaming and creating.",
        price: 10499000,
        stock: 12,
        images: ["https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600"],
        categoryId: pcComponents.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "AMD Ryzen 9 7950X3D",
        slug: "amd-ryzen-9-7950x3d",
        description: "16-Core, 32-Thread Desktop Processor with AMD 3D V-Cache Technology. Incredible performance for gamers and creators.",
        price: 11999000,
        stock: 8,
        images: ["https://images.unsplash.com/photo-1624696941338-7fba0f92ea20?w=600"],
        categoryId: pcComponents.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "NVIDIA GeForce RTX 4090",
        slug: "nvidia-geforce-rtx-4090",
        description: "The ultimate GeForce GPU. It brings an enormous leap in performance, efficiency, and AI-powered graphics.",
        price: 36999000,
        comparePrice: 38999000,
        stock: 3,
        images: ["https://plus.unsplash.com/premium_photo-1667083040319-a9a3b631d8ce?w=600"],
        categoryId: pcComponents.id,
        featured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: "ASUS ROG MAXIMUS Z790 HERO",
        slug: "asus-rog-maximus-z790-hero",
        description: "Intel Z790 ATX motherboard with 20+1 power stages, DDR5, five M.2 slots, PCIe 5.0, Wi-Fi 6E, and Aura Sync RGB.",
        price: 11499000,
        stock: 5,
        images: ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"],
        categoryId: pcComponents.id,
        featured: false,
      },
    }),
    prisma.product.create({
      data: {
        name: "Corsair Vengeance RGB 32GB DDR5",
        slug: "corsair-vengeance-rgb-32gb-ddr5",
        description: "32GB (2x16GB) DDR5 6000MHz C36 Memory Kit. Dynamic multi-zone RGB lighting with peak performance.",
        price: 2499000,
        comparePrice: 2899000,
        stock: 25,
        images: ["https://images.unsplash.com/photo-1562976540-1502c2145186?w=600"],
        categoryId: pcComponents.id,
        featured: false,
      },
    }),
  ]);

  console.log("✅ Products created:", products.length);
  console.log("\n🎉 Seed complete! Login credentials:");
  console.log("   Admin: admin@willtech.id / admin123");
  console.log("   Customer: customer@example.com / customer123");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
