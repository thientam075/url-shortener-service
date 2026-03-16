import express from 'express';
import cors from 'cors';
import { logger } from './middleware/logger';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';
import urlRoutes from './routes/url.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(rateLimiter);

app.use('/', urlRoutes);           // redirect route
app.use('/api', urlRoutes);        // POST /api/shorten

app.use(errorHandler);

export default app;