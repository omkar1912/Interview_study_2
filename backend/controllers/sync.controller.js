import { errorHandler } from '../utils/error.handler.js';
import SyncService from '../services/sync.service.js';
class SyncController{
    constructor() {
        this.syncService = new SyncService();
    }

    async syncData(req, res) {
        try {
            const customerData = await this.syncService.getCustomerDataFromSystemA();
            if (!customerData || customerData.length === 0) {
                logger.warn('No customer data found to sync');
                return res.status(404).json({
                    message: 'No customer data found to sync'
                });
            }

            const crmData = 
        }
        catch (error) {
            errorHandler(error, req, res);
        }
    }
}