import express from 'express';
import SyncController from '../controllers/sync.controller.js';

const router = express.Router();
const syncController = new SyncController();

router.post('/customers', (req, res) => syncController.syncData(req, res));

export default router;


