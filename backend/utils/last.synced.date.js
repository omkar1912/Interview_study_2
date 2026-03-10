import fs from 'fs/promises';
import { errorHandler } from './error.handler.js';

export async function getLastSyncedDate() {
    try {
        const data = await fs.readFile('last.synced.date.txt', 'utf-8')

        const lastSyncedDate = new Date(data.trim());
        if (isNaN(lastSyncedDate.getTime())) {
            errorHandler(new Error('Invalid date format in last.synced.date.txt'), null);
            return null;
        }
        return lastSyncedDate;
    } catch (error) {
        errorHandler(error, null);
        return null;
    }   
}

export async function updateLastSyncedDate() {
    try {
        const now = new Date().toISOString();
        await fs.writeFile('last.synced.date.txt', now, 'utf-8');
    } catch (error) {
        errorHandler(error, null);
    }
}