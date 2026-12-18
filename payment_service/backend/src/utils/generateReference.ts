import crypto from "crypto";

export const generateReferenceId = (): string => {
  const prefix = "ORD";
  const timestamp = Date.now();
  const randomString = crypto.randomBytes(3).toString("hex").toUpperCase();

  return `${prefix}-${timestamp}-${randomString}`;
}