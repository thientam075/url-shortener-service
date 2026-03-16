import { Request, Response, NextFunction } from 'express';
import { redis } from '../config';

export const rateLimiter = async (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const key = `rate:limit:${ip}`;
  const limit = 10; // 10 requests per minute
  const window = 60; // seconds

  try {
    const requests = await redis.incr(key);
    if (requests === 1) {
      await redis.expire(key, window);
    }

    if (requests > limit) {
      res.status(429).json({ error: 'Too many requests. Try again later.' });
      return;
    }
    next();
  } catch (err) {
    console.error('Rate limiter error:', err);
    next();
  }
};