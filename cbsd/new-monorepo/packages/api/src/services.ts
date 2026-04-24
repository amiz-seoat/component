import { db, pingStats, sql } from "@repo/db";

const validSources = ["web"] as const;

export async function getAllPings() {
  const stats = await db.select().from(pingStats);
  return validSources.map((source) => ({
    source,
    count: stats.find((item) => item.source === source)?.count ?? 0,
  }));
}

export async function incrementPing(source: string) {
  if (!validSources.includes(source as (typeof validSources)[number])) {
    throw new Error("Invalid source");
  }

  await db
    .insert(pingStats)
    .values({ source, count: 1 })
    .onConflictDoUpdate({
      target: pingStats.source,
      set: { count: sql`${pingStats.count} + 1` },
    });
}
