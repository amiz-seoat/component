import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import path from "node:path";
import { sql } from "drizzle-orm";
import * as schema from "./schema";
import { pingStats } from "./schema";

const DB_PATH = path.resolve(process.cwd(), "../../metrics.db");
const sqlite = new Database(DB_PATH);

export const db = drizzle(sqlite, { schema });
export { pingStats, sql };
