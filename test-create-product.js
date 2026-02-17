
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const slug = `test-multi-image-${Date.now()}`;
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
            categoryId: "test-category", // We might need a valid category ID if FK constraint exists
            brandId: "test-brand",       // We might need a valid brand ID if FK constraint exists
            isPriceVisible: true,
            subcategory: "Test Sub",
            brand: {
                connectOrCreate: {
                    where: { slug: 'test-brand' },
                    create: { name: 'Test Brand', slug: 'test-brand' }
                }
            },
            category: {
                connectOrCreate: {
                    where: { slug: 'test-category' },
                    create: { name: 'Test Cat', slug: 'test-category', subcategories: '{}' }
                }
            }
        }
    });
    console.log("Created Product ID:", product.id);
    console.log("Images Saved:", product.images);
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
