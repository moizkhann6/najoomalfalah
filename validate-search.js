
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Seeding test data...");
    let brand, category, product;

    try {
        brand = await prisma.brand.create({
            data: { name: 'Test Brand', slug: `test-brand-${Date.now()}` }
        });
        console.log("Brand created:", brand.id);

        category = await prisma.category.create({
            data: { name: 'Test Cat', slug: `test-cat-${Date.now()}`, subcategories: JSON.stringify({ en: [], ar: [] }) }
        });
        console.log("Category created:", category.id);

        product = await prisma.product.create({
            data: {
                name: JSON.stringify({ en: "SearchTest Product", ar: "بحث" }),
                description: JSON.stringify({ en: "Desc", ar: "وصف" }),
                price: 100,
                specs: "[]",
                images: "[]",
                image: 'https://example.com/image.jpg',
                slug: `search-test-${Date.now()}`,
                brandId: brand.id,
                categoryId: category.id,
                isPriceVisible: true,
                mpn: "TESTMPN"
            }
        });
        console.log("Product created:", product.id);

        const query = "SearchTest";
        console.log("Testing search query...");

        const products = await prisma.product.findMany({
            where: {
                OR: [
                    { name: { contains: query } },
                    { description: { contains: query } },
                    { mpn: { contains: query } },
                    { brand: { name: { contains: query } } },
                    { specs: { contains: query } }
                ]
            },
            include: {
                brand: true,
                category: true
            },
            take: 1
        });
        console.log("Search successful. Products found:", products.length);

        if (products.length > 0) {
            const p = products[0];
            console.log("Brand Name:", p.brand?.name);
            console.log("Category Slug:", p.category?.slug);

            // Match API logic
            const formatted = {
                id: p.id,
                brand: p.brand.name,
                category: p.category.slug
            };
            console.log("Formatted:", formatted);
        } else {
            console.warn("Product NOT FOUND by search!");
        }

    } catch (e) {
        console.error("Search failed with error:", e);
    } finally {
        // Cleanup
        if (product) await prisma.product.delete({ where: { id: product.id } });
        if (brand) await prisma.brand.delete({ where: { id: brand.id } });
        if (category) await prisma.category.delete({ where: { id: category.id } });
        await prisma.$disconnect();
    }
}

main();
