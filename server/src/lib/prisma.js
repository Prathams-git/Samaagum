import { PrismaClient } from '@prisma/client';

// Single shared PrismaClient instance across all routes and plugins
export const prisma = new PrismaClient();
