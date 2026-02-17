const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
    const products = await p.product.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: { id: true, name: true, image: true, images: true, createdAt: true }
    });
    products.forEach(x => {
        console.log('===');
        console.log('ID:', x.id);
        console.log('Name:', x.name.substring(0, 60));
        console.log('Created:', x.createdAt);
        console.log('image:', x.image);
        console.log('images (raw):', x.images);
        try {
            const parsed = JSON.parse(x.images);
            console.log('images count:', parsed.length);
        } catch (e) {
            console.log('parse error');
        }
    });
}

main().finally(() => p.$disconnect());
