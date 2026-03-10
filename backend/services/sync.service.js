import axios from "axios";
import httpClient from "../utils/http.client.js";
import { errorHandler } from '../utils/error.handler.js';
import { getLastSyncedDate, updateLastSyncedDate } from "../utils/last.synced.date.js";
class SyncService {
    async getCustomerDataFromSystemA() {
        try {
            const url = process.env.SYSTEM_A_API_URL;
            const lastSyncedDate = await getLastSyncedDate();
            const params = lastSyncedDate ? { last_synced_date: lastSyncedDate.toISOString() } : {};
            const response = await httpClient.get(url, { params});
            const users = response && response.data && Array.isArray(response.data.users) ? response.data.users : [];
            return users;
        }
        catch (error) {
            logger.error(`Error in SyncService.getCustomerDataFromSystemA: ${error.message}`)
            errorHandler(error);
        }
    }

    async syncDataToSystemB(crmData) {
        try {
            const url = process.env.SYSTEM_B_API_URL;
            const response = await httpClient.post(url, { customer: crmData });
            await updateLastSyncedDate();
            return response.data;
        }
        catch (error) {
            logger.error(`Error in SyncService.syncDataToSystemB: ${error.message}`);
            errorHandler(error);
        }
    }
}

export default SyncService;