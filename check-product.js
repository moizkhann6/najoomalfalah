
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const product = await prisma.product.findFirst({
        orderBy: { createdAt: 'desc' }
    });
    console.log("Last Product:", product.name);
    console.log("Images Raw:", product.images);
    try {
        console.log("Images Parsed:", JSON.parse(product.images));
    } catch (e) {
        console.log("Images Parse Error:", e.message);
    }
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
