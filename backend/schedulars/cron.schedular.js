import cron from 'node-cron';
import SyncJob from '../jobs/sync.job.js';

export const startCronJob = () => {
    cron.schedule('*/2 * * * *', async () => {
        await SyncJob.run();
    });
};