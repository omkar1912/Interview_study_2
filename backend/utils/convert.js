import logger from './logger.js';

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';
const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

const validateEmail = (email) => {
    if (!isNonEmptyString(email)) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}
export const convertToCRMFormat = (customerData) => {

}