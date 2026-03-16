import { Request, Response } from 'express';
import { UrlService } from '../services/url.service';
import { ShortenRequest } from '../types';

const service = new UrlService();

export const shortenUrl = async (req: Request, res: Response) => {
    try {
        const body: ShortenRequest = req.body;
        if (!body.originalUrl) {
            res.status(400).json({ error: 'originalUrl is required' });
            return;
        }

        const result = await service.shorten(body);
        res.status(201).json(result);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
    }
};

export const redirectUrl = async (req: Request, res: Response) => {
    try {
        const shortCode = String(req.params.shortCode);
        const originalUrl = await service.redirect(shortCode);
        res.redirect(301, originalUrl);
    } catch (err: any) {
        res.status(404).json({ error: 'URL not found or expired' });
    }
};