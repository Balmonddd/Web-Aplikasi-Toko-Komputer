const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const orders = await prisma.order.findMany({
    include: { user: true }
  });
  console.log('Total Orders:', orders.length);
  orders.forEach(o => {
    console.log(`- Order: ${o.orderNumber}, Status: ${o.status}, User: ${o.user?.email || 'None'}`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
