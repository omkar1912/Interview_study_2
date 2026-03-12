import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { errorHandler } from './utils/error.handler.js';
import logger from './utils/logger.js';
import { rateLimit } from 'express-rate-limit';
import syncRoutes from './routes/sync.routes.js';
import webhookRoutes from './routes/webhook.routes.js';
import { startCronJob } from './schedulars/cron.schedular.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP address, please try again after 15 minutes'

});

app.use(limiter);

const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : [];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error('Not allowed by CORS'));

        }
    }
}));

app.use(express.json());

app.use('/api/sync', syncRoutes);
app.use('/webhook', webhookRoutes);

app.use(errorHandler);

app.listen(port, () => {
    logger.info(`Server is running on port ${port}`);
    // startCronJob();
});