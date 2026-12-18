import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql2 from "mysql2";
import * as schema from "./schema";
import { env } from "../config/env";

// create a connection pool
const connection = mysql2.createPool({
  host: env.DB_HOST,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  port: env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const db: MySql2Database<typeof schema> = drizzle(connection, { 
  schema,
  mode: "default"
 })