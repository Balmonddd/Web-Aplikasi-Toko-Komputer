const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany();
  console.log('Total Products:', products.length);
  products.forEach(p => {
    console.log(`- Product: ${p.name}, Stock: ${p.stock}`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
