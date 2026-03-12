import logger from "../utils/logger.js";

export const subscriptionUpdateHandler = async (subcription) => {
    logger.info(`Subcription updated for Subcription ID: ${subcription.id}`)
}