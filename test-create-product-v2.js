
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const slug = `test-multi-image-${Date.now()}`;

    // Ensure Category Exists
    let category = await prisma.category.findFirst({ where: { slug: 'test-category' } });
    if (!category) {
        category = await prisma.category.create({
            data: {
                name: JSON.stringify({ en: "Test Cat", ar: "تجربة" }),
                slug: 'test-category',
                subcategories: JSON.stringify({ en: ["Sub1"], ar: ["فرعي1"] })
            }
        });
    }

    // Ensure Brand Exists
    let brand = await prisma.brand.findFirst({ where: { slug: 'test-brand' } });
    if (!brand) {
        brand = await prisma.brand.create({
            data: { name: 'Test Brand', slug: 'test-brand' }
        });
    }

    const product = await prisma.product.create({
        data: {
            slug: slug,
            name: JSON.stringify({ en: "Multi Image Test", ar: "تجربة" }),
            description: JSON.stringify({ en: "Desc", ar: "وصف" }),
            price: 100,
            specs: "{}",
            images: JSON.stringify([
                "/uploads/img1.jpg",
                "/uploads/img2.jpg",
                "/uploads/img3.jpg"
            ]),
            image: "/uploads/img1.jpg",
            categoryId: category.id,
            brandId: brand.id,
            isPriceVisible: true,
            subcategory: "Sub1",
        }
    });
    console.log("Created Product ID:", product.id);
    console.log("Images Saved:", product.images);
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
