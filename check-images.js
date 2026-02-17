const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const settings = await prisma.siteSettings.findFirst();
    console.log("Settings Logo:", settings?.logo);

    const banners = await prisma.marketingBanner.findMany();
    console.log("Banners:", banners.map(b => ({ id: b.id, image: b.image })));
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
