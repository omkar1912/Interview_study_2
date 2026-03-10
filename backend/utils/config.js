import dotenv from 'dotenv';
import logger from './logger.js';
import { errorHandler } from './error.handler.js';
dotenv.config();

const requiredEnvUrls = [
    'SYSTEM_A_API_URL',
    'SYSTEM_B_API_URL',
];

function checkRequiredUrls() {
    const missing = requiredEnvUrls.filter(key => !process.env[key]);
    if (missing.length > 0) {
        logger.error(`Missing required environment variables: ${missing.join(', ')}`);
        // errorHandler(new Error(`Missing required environment variables:  ${missing.join(', ')}`));
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
}

function intEnv(name, fallback) {
    const v = process.env[name];
    if (!v) return fallback;
    const n = parseInt(v, 10);
    return Number.isNaN(n) ? fallback : n;
    
}

function floatEnv(name, fallback) {
    const v = process.env[name];
    if (!v) return fallback;
    const n = parseFloat(v);
    return Number.isNaN(n) ? fallback : n;
}

checkRequiredUrls();

const config = {
    systemAApiUrl: process.env.SYSTEM_A_API_URL,
    systemBApiUrl: process.env.SYSTEM_B_API_URL,
    systemAApiKey: process.env.SYSTEM_A_API_KEY,
    systemBApiKey: process.env.SYSTEM_B_API_KEY,

    retryAttempts: intEnv('RETRY_ATTEMPTS', 3),
    retryDelay: intEnv('RETRY_DELAY', 1000),
    retryBackOffFactor: floatEnv('RETRY_BACKOFF_FACTOR', 2),
    
    httpTimeOut: intEnv('HTTP_TIMEPUT',10000)
}

export default config;