
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Testing Homepage Query...");
    try {
        const featuredCategories = await prisma.category.findMany({
            where: {
                products: {
                    some: {
                        isFeatured: true
                    }
                }
            },
            include: {
                products: {
                    where: {
                        isFeatured: true
                    },
                    take: 4,
                    orderBy: {
                        updatedAt: 'desc'
                    },
                    include: {
                        category: {
                            select: { slug: true }
                        }
                    }
                }
            },
            take: 5
        });
        console.log("Homepage Query Successful. Categories found:", featuredCategories.length);
        if (featuredCategories.length > 0) {
            console.log("First Category:", featuredCategories[0].name);
            console.log("First Product:", featuredCategories[0].products[0]?.name);
        }

    } catch (e) {
        console.error("Homepage Query FAILED:", e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
