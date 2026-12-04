import "dotenv/config";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import pool from "./DBConfig.js";


const schemaPath = fileURLToPath(
  new URL("../Database/schema.sql", import.meta.url)
);

pool.connect()

try {
  const schema = await readFile(schemaPath, "utf8");
  await pool.query(schema);
  console.log("Schema applied successfully.");
} catch (error) {
  console.error("Failed to apply schema:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}