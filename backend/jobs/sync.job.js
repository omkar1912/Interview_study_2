import logger from "../utils/logger.js";
import SyncService from "../services/sync.service.js";

class SyncJob{
    constructor() {
        this.syncService = new SyncService();
    }

    static async run() {
        logger.info("Starting sync job");
        const syncJob = new SyncJob();
        const users = await syncJob.syncService.getCustomerDataFromSystemA();
        logger.info(`Retrieved ${users.length} users from System A`);
    }
}

export default SyncJob;