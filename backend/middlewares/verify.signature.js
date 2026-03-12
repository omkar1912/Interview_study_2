import logger from "../utils/logger.js";

const signatureKey = process.env.STRIPE_WEBHOOK_SECRET ? process.env.STRIPE_WEBHOOK_SECRET : '';

export function verifyStripeSignature(req, res, next) {
    const signature = req.headers['stripe-signature'];

    if (!signature) {
        logger.error('Missing Stripe Signature in the request headers');
        errorHandler(new Error('Missing Stripe Signature'), null);
    }

    if (signature !== signatureKey) {
        logger.error('Invalid Stripe Signature');
        errorHandler(new Error('Invalid Stripe Signature'), null);
    }

    next();
}