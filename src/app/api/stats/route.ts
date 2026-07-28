import { NextResponse } from "next/server";

export async function GET() {
  const stats = {
    server: {
      name: "Azonera Main",
      status: "online",
      version: "5.2.1",
      engine: "Canary 15.x",
      rate: {
        experience: 5,
        skill: 3,
        magic: 3,
        loot: 1,
      },
      features: ["Real Map", "Forge System", "Bestiary", "Wheel of Destiny", "Imbuements"],
    },
    players: {
      online: 127,
      peak: 342,
      peakDate: "2024-12-14",
      total: 12458,
      totalCharacters: 28934,
    },
    guilds: {
      total: 89,
      open: 23,
    },
    world: {
      totalKills: 1245678,
      totalDeaths: 456789,
      totalQuests: 80,
      totalBosses: 45,
      totalMonsters: 300,
    },
    uptime: 99.8,
    lastServerSave: new Date().toISOString(),
    createdAt: "2024-01-01T00:00:00Z",
  };

  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
