const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    // Check categories
    console.log("=== CATEGORIES ===");
    const cats = await prisma.category.findMany();
    for (const cat of cats) {
        console.log(`Category: ${cat.name} (${cat.slug})`);
        console.log(`  subcategories length: ${cat.subcategories?.length}`);
        try {
            JSON.parse(cat.subcategories);
            console.log("  subcategories JSON: OK");
        } catch (e) {
            console.error(`  subcategories JSON FAIL: ${e.message}`);
            console.log(`  RAW VALUE: ${cat.subcategories}`);
        }
    }

    // Check products
    console.log("\n=== PRODUCTS ===");
    const products = await prisma.product.findMany();
    for (const p of products) {
        console.log(`Product: ${p.slug}`);
        for (const field of ['name', 'description', 'images', 'specs']) {
            try {
                JSON.parse(p[field]);
            } catch (e) {
                console.error(`  ${field} JSON FAIL: ${e.message}`);
                console.log(`  RAW (first 600 chars): ${p[field]?.substring(0, 600)}`);
            }
        }
    }

    // Check page content
    console.log("\n=== PAGE CONTENT ===");
    const pages = await prisma.pageContent.findMany();
    for (const page of pages) {
        console.log(`Page: ${page.slug}`);
        for (const field of ['title', 'content']) {
            const val = page[field];
            console.log(`  ${field} length: ${val?.length}`);
            try {
                JSON.parse(val);
            } catch (e) {
                console.error(`  ${field} JSON FAIL at: ${e.message}`);
                // Show chars around position 508
                if (val && val.length > 500) {
                    console.log(`  Chars 500-520: ${JSON.stringify(val.substring(500, 520))}`);
                }
                console.log(`  RAW (first 600 chars): ${val?.substring(0, 600)}`);
            }
        }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
