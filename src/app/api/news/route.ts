import { NextResponse } from "next/server";

const NEWS_DATA = [
  {
    id: 1,
    title: "Season 5: The Awakening — Now Live!",
    slug: "season-5-the-awakening",
    excerpt: "Discover new zones, bosses, and the legendary Forge system in our biggest update yet.",
    category: "announcement",
    author: "Azonera Team",
    date: "2024-12-15",
    views: 2847,
    pinned: true,
    tags: ["season 5", "update", "forge"],
  },
  {
    id: 2,
    title: "Winter Festival Event — Exclusive Rewards",
    slug: "winter-festival-event",
    excerpt: "Complete special quests and earn unique outfits, mounts, and rare items during the holiday season.",
    category: "event",
    author: "Community Manager",
    date: "2024-12-12",
    views: 1523,
    pinned: false,
    tags: ["event", "winter", "rewards"],
  },
  {
    id: 3,
    title: "Server Maintenance — December 10th",
    slug: "server-maintenance-december",
    excerpt: "Scheduled maintenance to implement critical security patches and performance improvements.",
    category: "maintenance",
    author: "Technical Team",
    date: "2024-12-10",
    views: 987,
    pinned: false,
    tags: ["maintenance", "security"],
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const limit = parseInt(searchParams.get("limit") || "10");

  let filtered = [...NEWS_DATA];

  if (category && category !== "all") {
    filtered = filtered.filter((n) => n.category === category);
  }

  return NextResponse.json(
    {
      news: filtered.slice(0, limit),
      total: filtered.length,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
      },
    }
  );
}
