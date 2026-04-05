import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

export const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "dny@ne$h",
  database: "healthcare_verification"
});
