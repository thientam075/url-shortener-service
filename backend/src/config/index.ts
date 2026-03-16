import dotenv from 'dotenv';
import { createClient } from 'redis';
import { PrismaClient } from '@prisma/client';

dotenv.config();

export const prisma = new PrismaClient();

export const redis = createClient({
  url: process.env.REDIS_URL,
});

redis.on('error', (err) => console.error('Redis error:', err));
redis.connect().then(() => console.log('✅ Redis connected'));

export const PORT = process.env.PORT || 3000;