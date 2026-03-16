import { prisma, redis } from '../config';
const day = 24 * 60 * 60;
export class UrlRepository {
  async create(shortCode: string, originalUrl: string, expiresAt?: Date) {
    const url = await prisma.url.create({
      data: { shortCode, originalUrl, expiresAt },
    });
    // Cache for 7 days
    await redis.set(`url:${shortCode}`, originalUrl, { EX: 7 * day });
    return url;
  }

  async findByShortCode(shortCode: string) {
    // Check cache first
    const cached = await redis.get(`url:${shortCode}`);
    if (cached) return { originalUrl: cached };

    const url = await prisma.url.findUnique({ where: { shortCode } });
    if (url && (!url.expiresAt || url.expiresAt > new Date())) {
      await redis.set(`url:${shortCode}`, url.originalUrl, { EX: 7 * day });
      return url;
    }
    return null;
  }

  async incrementClicks(shortCode: string) {
    await prisma.url.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    });
  }

  async isCodeTaken(shortCode: string) {
    return !!(await prisma.url.findUnique({ where: { shortCode } }));
  }
}