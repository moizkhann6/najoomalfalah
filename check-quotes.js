const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
    const quotes = await p.quoteRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 3 });
    console.log('Quotes in DB:', quotes.length);
    for (const q of quotes) {
        console.log(' -', q.name, '|', q.status, '|', q.createdAt);
    }
}

main().finally(function () { p.$disconnect(); });
