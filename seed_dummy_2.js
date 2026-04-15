const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const dummyItems = [
  { id: "1", name: "ASUS ROG STRIX RTX 4070 Ti SUPER 16GB GDDR6X OC", slug: "asus-rog-rtx4070ti", description: "VGA Gaming", price: 12999000, stock: 15, catName: "VGA" },
  { id: "2", name: "AMD Ryzen 9 9950X 16-Core 32-Thread Desktop Processor", slug: "amd-ryzen9-9950x", description: "Processor", price: 10499000, stock: 8, catName: "Processor" },
  { id: "3", name: "CORSAIR VENGEANCE DDR5 32GB (2x16GB) 6000MHz CL36", slug: "corsair-ddr5-32gb", description: "RAM", price: 2299000, stock: 30, catName: "RAM" },
  { id: "4", name: "Samsung 990 PRO 2TB NVMe M.2 SSD PCIe 4.0", slug: "samsung-990pro-2tb", description: "SSD", price: 3599000, stock: 20, catName: "SSD" },
  { id: "5", name: "1STPLAYER GAMING CHAIR DK1 - BLACK RED - All Steel", slug: "1stplayer-dk1-red", description: "Gaming Chair", price: 2150000, stock: 12, catName: "Gaming Chair" },
];

async function seed() {
  console.log("Seeding dummy products with specific IDs...");
  for (const item of dummyItems) {
    let category = await prisma.category.findUnique({ where: { slug: item.catName.toLowerCase().replace(/ /g, '-') } });
    if (!category) {
      category = await prisma.category.create({
        data: { name: item.catName, slug: item.catName.toLowerCase().replace(/ /g, '-') }
      });
    }
    
    // Create product exactly matching fallback payload
    await prisma.product.upsert({
      where: { id: item.id }, // Now matching by exact ID
      update: {
        stock: item.stock,
        isActive: true
      },
      create: {
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        price: item.price,
        stock: item.stock,
        images: ["https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600"],
        categoryId: category.id,
        featured: true,
        isActive: true
      }
    });
  }
  console.log("Seeding complete!");
}

seed().catch(console.error).finally(() => prisma.$disconnect());
