import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const pingStats = sqliteTable("ping_stats", {
  source: text("source").primaryKey(),
  count: integer("count").notNull().default(0),
});
