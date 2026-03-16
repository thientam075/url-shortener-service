import { generateShortCode } from '../utils/nanoid';
import { UrlRepository } from '../repository/url.repository';
import { ShortenRequest, ShortenResponse } from '../types';

const repo = new UrlRepository();

export class UrlService {
  async shorten(data: ShortenRequest): Promise<ShortenResponse> {
    let shortCode = data.alias || generateShortCode();

    // If alias provided, check uniqueness
    if (data.alias) {
      const taken = await repo.isCodeTaken(shortCode);
      if (taken) throw new Error('Custom alias already taken');
    } else {
      // Generate until unique
      while (await repo.isCodeTaken(shortCode)) {
        shortCode = generateShortCode();
      }
    }

    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await repo.create(shortCode, data.originalUrl, expiresAt);

    const shortUrl = `${process.env.BASE_URL || `http://localhost:${process.env.PORT}`}/${shortCode}`;
    return { shortUrl, shortCode };
  }

  async redirect(shortCode: string) {
    const url = await repo.findByShortCode(shortCode);
    if (!url) throw new Error('URL not found or expired');

    await repo.incrementClicks(shortCode);
    return url.originalUrl;
  }
}