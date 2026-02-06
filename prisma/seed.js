import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
            {
                name: 'Hambúrguer Artesanal',
                description: 'Pão brioche, blend bovino 180g, queijo cheddar e maionese da casa.',
                price: 32.5,
                category: 'Prato Principal',
                available: true,
            },
            {
                name: 'Batata Rústica',
                description: 'Batatas fritas com casca, temperadas com alecrim e páprica.',
                price: 18.0,
                category: 'Entrada',
                available: true,
            },
            {
                name: 'Petit Gâteau',
                description: 'Bolinho quente de chocolate acompanhado de sorvete de baunilha.',
                price: 24.9,
                category: 'Sobremesa',
                available: true,
            },
            {
                name: 'Suco de Laranja Natural',
                description: 'Suco extraído na hora, 500ml, sem adição de açúcar.',
                price: 12.0,
                category: 'Bebida',
                available: true,
            },
            {
                name: 'Risoto de Cogumelos',
                description: 'Arroz arbóreo, mix de cogumelos frescos e queijo parmesão.',
                price: 45.0,
                category: 'Prato Principal',
                available: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
