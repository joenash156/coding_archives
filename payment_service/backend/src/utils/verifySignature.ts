import crypto from "crypto";
import { env } from "../configs/env";

export const verifyPaystackSignature = (signature: string, body: any): boolean => {
  const hash = crypto.createHmac("sha512", env.paystackSecretKey as string).update(JSON.stringify(body)).digest("hex");

  return hash === signature;
}