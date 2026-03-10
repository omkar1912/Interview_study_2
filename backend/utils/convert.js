import { errorHandler } from "./error.handler.js";
import logger from "./logger.js";

const isNonEmptyString = (v) => typeof v === "string" && v.trim() !== "";
const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

const validateEmail = (email) => {
  if (!isNonEmptyString(email)) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

const dedupeKey = (customer) => {
  if (!customer || customer == null || typeof customer !== "object")
    return `obj:${String(customer)}`;

  if (
    typeof customer.id !== "undefined" &&
    customer.id !== null &&
    String(customer.id).trim() !== ""
  ) {
    return `id:${String(customer.id).trim()}`;
  }

  const parts = {
    firstName: isNonEmptyString(customer.firstName)
      ? customer.firstName.trim()
      : "",
    lastName: isNonEmptyString(customer.lastName)
      ? customer.lastName.trim()
      : "",
    email: customer.email,
  };

  return `obj:${JSON.stringify(parts)}`;
};

export const convertToCRMFormat = (customerData) => {
  try {
    if (!Array.isArray(customerData)) {
      logger.info(
        `Input must be an array for payload to store the data in the CRM Data`,
      );

      errorHandler(new Error("Input must be array"), null);
    }

    const seen = new Set();
    const cleaned = [];
    let skipped = 0;

    for (const raw of customerData) {
      if (!raw || typeof raw !== "object") {
        logger.warn(
          `Skipping invalid entry (not an object): ${JSON.stringify(raw)}`,
        );
        skipped++;
        continue;
      }

      const firstName = isNonEmptyString(raw.firstName)
        ? raw.firstName.trim()
        : "";
      const lastName = isNonEmptyString(raw.lastName)
        ? raw.lastName.trim()
        : "";
      const email = normalizeEmail(raw.email);
      const referenceId =
        typeof raw.id !== "undefined" && raw.id !== null ? raw.id : undefined;

      const hasName = firstName !== "" || lastName !== "";
      const emailOk = validateEmail(email);

      if (!referenceId && !emailOk) {
        logger.warn(
          `Skipping customer (no id and invalid/missing email): ${JSON.stringify({ firstName, lastName, email })}`,
        );
        skipped++;
        continue;
      }

      if (!hasName) {
        logger.warn(
          `Skipping customer (missing name): ${JSON.stringify({ referenceId, email })}`,
        );
        skipped++;
        continue;
      }

      const candidate = { referenceId, firstName, lastName, email };
      const key = dedupeKey(candidate);
      if (seen.has(key)) {
        logger.info(`Duplicate customer skipped (key=${key}).`);
        continue;
      }
      seen.add(key);
      cleaned.push(candidate);
    }
      
      const mapped = cleaned.map(c => ({
          referenceId: c.referenceId,
            name: `${c.firstName}${c.firstName && c.lastName ? ' ' : ''}${c.lastName}`.trim(),
            email: c.email,
            body: `${c.firstName} ${c.lastName} is a valued customer with email ${c.email}.`.trim()
      }));

      logger.info(`Conversion complete: ${cleaned.length} valid customers, ${skipped} skipped.`);

      return mapped;
  } catch (error) {
    logger.error("Error converting to CRM format: ", error);
    errorHandler(error, null);
  }
};
