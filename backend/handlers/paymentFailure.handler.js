import logger from "../utils/logger.js";

export const paymentFailureHandler = async (paymentIntent) => {
    logger.error(`Payment failed for PaymentIntent ID: ${paymentIntent.order_id
        }`);
}