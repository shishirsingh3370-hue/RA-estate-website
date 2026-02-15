import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

const prismaClientSingleton = () => {
    try {
        return new PrismaClient()
    } catch (e) {
        console.warn("Failed to initialize Prisma Client (missing DATABASE_URL?)");
        return undefined as unknown as PrismaClient
    }
}

export const prisma = globalForPrisma.prisma || prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
