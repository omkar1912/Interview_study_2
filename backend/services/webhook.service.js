import { paymentFailureHandler } from '../handlers/paymentFailure.handler.js';
import { paymentSucceededHandler } from '../handlers/paymentSuceeded.handler.js';
import { subscriptionUpdateHandler } from '../handlers/subcriptionUpdated.handler.js';
import logger from '../utils/logger.js';
import { errorHandler } from '../utils/error.handler.js';

class WebhookService{
    async process(event) {
        try {
            console.log('Processing event:', event);
            const eventType = event.type;
            const result = [];
            switch (eventType) {
                case 'payment_intent.succeeded':
                    await paymentSucceededHandler(event.order);
                    result['paymentSuccess'] = true;
                    result['successMessage'] = `Payment Succeeded for the Order ${event.order.order_id} Id`;
                    break;
                
                case 'payment_intent.payment_failed':
                    await paymentFailureHandler(event.order);
                    result['paymentFailure'] = true;
                    result['failureMessage'] = `Payment Failed for the order Id`;
                    break;
                
                case 'customer.subscription.updated':
                    await subscriptionUpdateHandler(event.subcription);
                    result['subscriptionUpdate'] = true;
                    result['subscriptionUpdateMessage'] = `Subscription Updated For the Subscription Id`;
                    break;
                
                default:
                    logger.warn(`Unhandled event type: ${eventType}`);
            }

            return result;

        } catch (error) {
            logger.error(`Error processing webhook event: ${error.message}`);
        }
    }
}

export default WebhookService;