import axios from 'axios';
import axiosRetry from 'axios-retry';
import logger from './logger.js';
import dotenv from 'dotenv';
import { errorHandler } from './error.handler.js';
import config from './config.js';
dotenv.config();

const httpClient = axios.create({
    timeout: config.httpTimeOut
});

axiosRetry(httpClient, {
    retries: config.retryAttempts,
    retryCondition: (error) => {
        if (axiosRetry.isNetworkOrIdempotentRequestError(error)) return true;
        const status = error.response ? error.response.status : null;

        return status >= 500 && status < 599;
    },
    retryDelay: (retryCount) => {
        const base = config.retryDelay;
        const factor = config.retryBackOffFactor;
        const exp = Math.pow(factor, retryCount - 1);
        const jitter = Math.floor(Math.random() * Math.min(200, base));
        const delay = Math.floor(base * exp + jitter);
        logger.warn(`Retrying request,attempt ${retryCount}, delay ${delay}ms`);
        return delay;
    }
});

httpClient.interceptors.request.use(cfg => {
    try {
        const url = cfg.url || '';
        if (config.systemAApiUrl && url.includes(config.systemAApiUrl)) {
            if (config.systemAApiKey) cfg.headers['Authorization'] = `Bearer ${config.systemAApiKey}`;
        } else if (config.systemBApiUrl && url.includes(config.systemBApiUrl)) {
            if (config.systemBApiKey) cfg.headers['Authorization'] = `Bearer ${config.systemBApiKey}`;
        }
    } catch (e) {
        logger.error(`Error in request interceptor: ${e.message}`);
    }
    return cfg;
}, error => {
    logger.error(`Error in request interceptor: ${error.message}`);
    return Promise.reject(error);
});

export default httpClient;
