import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    if (!process.env.DATABASE_URL) {
        console.warn("DATABASE_URL not set, returning empty list.");
        return NextResponse.json([]);
    }
    try {
        const { searchParams } = new URL(request.url);
        const location = searchParams.get('location');
        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');

        // Build filter query
        const whereClause: any = {};

        if (location) {
            whereClause.location = { contains: location, mode: 'insensitive' };
        }

        if (minPrice) {
            whereClause.price = { ...whereClause.price, gte: parseInt(minPrice) };
        }

        if (maxPrice) {
            whereClause.price = { ...whereClause.price, lte: parseInt(maxPrice) };
        }

        const properties = await prisma.property.findMany({
            where: whereClause,
            orderBy: { createdAt: 'desc' }
        });

        return NextResponse.json(properties);
    } catch (error) {
        console.error('Request error', error);
        return NextResponse.json({ error: 'Error fetching properties' }, { status: 500 });
    }
}
