const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const dummyItems = [
  { name: "ASUS ROG STRIX RTX 4070 Ti SUPER", slug: "asus-rog-rtx4070ti", description: "VGA Gaming", price: 12999000, stock: 15, catName: "VGA" },
  { name: "AMD Ryzen 9 9950X", slug: "amd-ryzen9-9950x", description: "Processor", price: 10499000, stock: 8, catName: "Processor" },
  { name: "CORSAIR VENGEANCE DDR5 32GB", slug: "corsair-ddr5-32gb", description: "RAM", price: 2299000, stock: 30, catName: "RAM" },
  { name: "Samsung 990 PRO 2TB NVMe", slug: "samsung-990pro-2tb", description: "SSD", price: 3599000, stock: 20, catName: "SSD" },
  { name: "1STPLAYER GAMING CHAIR DK1", slug: "1stplayer-dk1-red", description: "Gaming Chair", price: 2150000, stock: 12, catName: "Gaming Chair" },
];

async function seed() {
  console.log("Seeding dummy products...");
  for (const item of dummyItems) {
    let category = await prisma.category.findUnique({ where: { slug: item.catName.toLowerCase().replace(/ /g, '-') } });
    if (!category) {
      category = await prisma.category.create({
        data: { name: item.catName, slug: item.catName.toLowerCase().replace(/ /g, '-') }
      });
    }
    
    // Create product
    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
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
