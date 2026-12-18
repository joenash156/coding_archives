import dotenv from "dotenv";

dotenv.config()

export const env = {
  serverPort: process.env.PORT,
  baseUrl: process.env.BASE_URL,

  // database
  mongodbUri: process.env.MONGODB_URI as string,

  clientUrl: process.env.CLIENT_URL,

  paystackBaseUrl: process.env.PAYSTACK_BASE_URL,

  // secrets
  paystackSecretKey: process.env.PAYSTACK_SECRETE_KEY
}