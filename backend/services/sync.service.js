import axios from "axios";
import { httpClient } from "../utils/http.client.js";
import { errorHandler } from '../utils/error.handler.js';
class SyncService {
    async getCustomerDataFromSystemA() {
        try {
            const url = process.env.SYSTEM_A_API_URL;
            const response = await httpClient.get(url);
            const users = response && response.data && Array.isArray(response.data.users) ? response.data.users : [];
            return users;
        }
        catch (error) {
            logger.error(`Error in SyncService.getCustomerDataFromSystemA: ${error.message}`)
            errorHandler(error);
        }
    }
}

export default SyncService;