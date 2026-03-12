import express from 'express';
import WebhookController from '../controllers/webhook.controller.js';
import { verifyStripeSignature } from '../middlewares/verify.signature.js';

const router = express.Router();
const webhookContoller = new WebhookController();

router.post('/payment' , verifyStripeSignature, webhookContoller.handleStripeWebhook.bind(webhookContoller));

export default router;