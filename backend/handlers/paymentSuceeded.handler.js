import logger from "../utils/logger.js";
import { errorHandler } from "../utils/error.handler.js";

export const paymentSucceededHandler = async (paymentIntent) => {
    logger.info(`Payment succeeded for PaymentIntent ID: ${paymentIntent.order_id}`);

    //Order Update
    //Email Sending or something like that
}

