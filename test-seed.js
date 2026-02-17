console.log('Starting test...');
try {
    const { PrismaClient } = require('@prisma/client');
    console.log('Imported PrismaClient');
    const prisma = new PrismaClient();
    console.log('Instantiated PrismaClient');
    prisma.$connect().then(() => {
        console.log('Connected');
        return prisma.$disconnect();
    }).catch(e => {
        console.error('Connection failed', e);
    });
} catch (e) {
    console.error('Crash:', e);
}
