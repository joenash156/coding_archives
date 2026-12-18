import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ,
  PORT: process.env.PORT || 5000,
  BASE_URL: process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`,

  // database
  DB_HOST: process.env.DB_HOST as string,
  DB_USER: process.env.DB_USER as string,
  DB_PASSWORD: process.env.DB_PASSWORD as string,
  DB_PORT: Number(process.env.DB_PORT),
  DB_NAME: process.env.DB_NAME as string
};