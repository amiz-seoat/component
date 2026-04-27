"use client";

import { useState } from "react";
import { Button } from "@repo/ui/button";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3005";

export default function Home() {
  const [message, setMessage] = useState("Click to call API");
  const [stats, setStats] = useState<Array<{ source: string; count: number }>>(
    []
  );

  async function pingApi() {
    await fetch(`${API_URL}/api/pings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "web" }),
    });

    const response = await fetch(`${API_URL}/api/pings`);
    const data = (await response.json()) as Array<{ source: string; count: number }>;
    setStats(data);
    setMessage("API call succeeded");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">Minimal Ride-Share Style Monorepo</h1>
      <p className="text-zinc-600 dark:text-zinc-300">{message}</p>
      <Button label="Ping API" onClick={pingApi} />
      <div className="w-full rounded-md border border-zinc-300 p-4 dark:border-zinc-700">
        <p className="mb-2 font-medium">Ping stats</p>
        {stats.length === 0 ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">No stats yet.</p>
        ) : (
          stats.map((item) => (
            <p key={item.source} className="text-sm">
              {item.source}: {item.count}
            </p>
          ))
        )}
      </div>
    </main>
  );
}
