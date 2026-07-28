import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://azonera.pl";

  const staticPages = [
    "",
    "/news",
    "/download",
    "/wiki",
    "/wiki/bosses",
    "/wiki/monsters",
    "/wiki/items",
    "/wiki/npcs",
    "/wiki/quests",
    "/wiki/bestiary",
    "/wiki/forge",
    "/wiki/imbuements",
    "/wiki/map",
    "/highscores",
    "/guilds",
    "/store",
    "/status",
    "/support",
    "/support/faq",
    "/support/rules",
    "/support/contact",
    "/statistics",
    "/statistics/kills",
    "/statistics/deaths",
    "/account/register",
    "/account/login",
    "/privacy",
    "/terms",
  ];

  return staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1.0 : path.startsWith("/wiki") ? 0.8 : 0.7,
  }));
}
