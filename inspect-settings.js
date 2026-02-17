
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Fetching Site Settings...");
    const settings = await prisma.siteSettings.findUnique({ where: { id: 'settings' } });
    console.log("Settings found:", settings ? "Yes" : "No");
    if (settings) {
        console.log("Company Name:", settings.companyName);
        console.log("Hero Title:", settings.heroTitle);
        console.log("Hero Desc:", settings.heroDesc);
        console.log("Address:", settings.address);
        console.log("Social Links:", settings.socialLinks);

        // Try parsing manually to see if it fails
        try { JSON.parse(settings.companyName); console.log("Company Name JSON OK"); } catch (e) { console.error("Company Name JSON FAIL:", e.message); }
        try { JSON.parse(settings.heroTitle); console.log("Hero Title JSON OK"); } catch (e) { console.error("Hero Title JSON FAIL:", e.message); }
        try { JSON.parse(settings.heroDesc); console.log("Hero Desc JSON OK"); } catch (e) { console.error("Hero Desc JSON FAIL:", e.message); }
        try { JSON.parse(settings.address); console.log("Address JSON OK"); } catch (e) { console.error("Address JSON FAIL:", e.message); }
        try { JSON.parse(settings.socialLinks); console.log("Social Links JSON OK"); } catch (e) { console.error("Social Links JSON FAIL:", e.message); }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
