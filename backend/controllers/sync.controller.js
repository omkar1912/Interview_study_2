import { errorHandler } from '../utils/error.handler.js';
import SyncService from '../services/sync.service.js';
import { convertToCRMFormat } from '../utils/convert.js';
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

            const crmData = convertToCRMFormat(customerData);
            if (!crmData || crmData.length === 0) {
                logger.warn('No valid customer data to sync after the conversion');
                return res.status(400).json({
                    message: 'No valid customer data to sync after the conversion'
                });
            }

            const syncResult = await this.syncService.syncDataToSystemB(crmData);

            return res.status(200).json({
                message: "Data Synced Successfully",
                data: syncResult
            });
        }
        catch (error) {
            errorHandler(error, req, res);
        }
    }
}

export default SyncController;