const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkLinks() {
    console.log('Checking database for hardcoded localhost links...');

    // Check MarketingBanners
    const banners = await prisma.marketingBanner.findMany();
    const badBanners = banners.filter(b =>
        (b.link && b.link.includes('localhost:3000')) ||
        (b.link2 && b.link2.includes('localhost:3000'))
    );

    if (badBanners.length > 0) {
        console.log(`Found ${badBanners.length} MarketingBanners with localhost links:`);
        badBanners.forEach(b => console.log(`- ID ${b.id}: ${b.link} / ${b.link2}`));
    }

    // Check SiteSettings (hero buttons etc)
    const settings = await prisma.siteSettings.findFirst();
    if (settings) {
        if (JSON.stringify(settings).includes('localhost:3000')) {
            console.log('Found localhost link in SiteSettings!');
        }
    }

    // Check PageContent
    const pages = await prisma.pageContent.findMany();
    const badPages = pages.filter(p => p.content.includes('localhost:3000'));
    if (badPages.length > 0) {
        console.log(`Found ${badPages.length} pages with localhost links:`);
        badPages.forEach(p => console.log(`- Slug ${p.slug}`));
    }

    // Check Announcements
    if (settings?.announcements && settings.announcements.includes('localhost:3000')) {
        console.log('Found localhost link in Announcements!');
    }

    console.log('Check complete.');
}

checkLinks()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
