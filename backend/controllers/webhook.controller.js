import WebhookService from "../services/webhook.service.js";
import logger from "../utils/logger.js";
import { errorHandler } from "../utils/error.handler.js";

class WebhookController {
    constructor() {
        this.webhookService = new WebhookService();
    }

    async handleStripeWebhook(req, res) {
        try {
            const event = req.body.event_details;
            const result = await this.webhookService.process(event);

            if (result && Object.keys(result).length > 0) {
                if (result.paymentSuccess) {
                    res.status(200).json({ message: result.successMessage})
                }
                if (result.paymentFailure) {
                    res.status(200).json({ message: result.failureMessage})
                }
                if (result.subscriptionUpdate) {
                    res.status(200).json({ message: result.subscriptionUpdateMessage})
                }
            }
            else {
                res.status(200).json({
                    message: `Event of type ${event.type} processed successfully.`
                });
            }
        }
        catch (error) {
            logger.error(
                `Error in WebhookController.handleStripewebhook: ${error.message}`
            );

            errorHandler(error);
            res.status(500).json({
                error: 'An error occurred while processing the webhook event.'
            });
        }
    }
}

export default WebhookController;