import logger from "../utils/logger.js";

export const subcriptionUpdateHandler = async (subcription) => {
    logger.info(`Subcription updated for Subcription ID: ${subcription.id}`)
}