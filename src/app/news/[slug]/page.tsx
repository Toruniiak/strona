import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Eye, ArrowLeft, Tag, User, ChevronRight, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NEWS = {
  "season-5-the-awakening": {
    title: "Season 5: The Awakening — Now Live!",
    category: "announcement",
    author: "Azonera Team",
    date: "2024-12-15",
    views: 2847,
    tags: ["season 5", "update", "forge"],
    content: `
## Welcome to Season 5: The Awakening!

We are thrilled to announce the launch of Season 5, our biggest update to date. This season brings an entirely new world to explore, a revolutionary Forge system, and dozens of new bosses and monsters.

### What's New?

#### 🌍 New Zones
- **The Void Realm** — A dimension between worlds filled with the most dangerous creatures
- **Dragon's Peak** — Home to the ancient Dragon Lords
- **Shadow Crypt** — Undead horrors await in the darkness

#### ⚔️ The Forge System
Upgrade, enchant, and customize your gear like never before. The Forge allows you to:
- Add elemental damage to weapons
- Enchant armor with special properties
- Combine materials to create unique items
- Trade forged items with other players

#### 🐉 New Bosses
- **The Void Sovereign** — The ultimate challenge
- **Warlock Prime** — Master of arcane destruction
- **Frost Giant King** — King of the frozen peaks

#### 📜 New Quests
Over 20 new quests with unique storylines, challenging objectives, and epic rewards.

### Double Experience Weekend
To celebrate the launch, enjoy **double experience** from all sources this weekend!

### How to Update
Simply download the latest client from our [Download Page](/download) or let the auto-updater handle it.

See you in-game!
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(NEWS).map((slug) => ({ slug }));
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS[slug as keyof typeof NEWS];

  if (!article) {
    notFound();
  }

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6">
            <Link href="/news" className="hover:text-[#FFC62A] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> News
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#FFC62A] truncate">{article.title}</span>
          </div>

          <article>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${
                  article.category === "announcement"
                    ? "bg-[#FFC62A]/10 text-[#FFC62A] border-[#FFC62A]/20"
                    : "bg-[#9CA3AF]/10 text-[#9CA3AF] border-[#9CA3AF]/20"
                }`}>
                  {article.category}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-black text-[#F9FAFB] mb-4">
                {article.title}
              </h1>

              <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" /> {article.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> {new Date(article.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> {article.views.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="glass rounded-xl p-8 prose prose-invert prose-headings:text-[#FFC62A] prose-strong:text-[#FFC62A] prose-a:text-[#FFC62A] max-w-none">
              <div dangerouslySetInnerHTML={{
                __html: article.content
                  .replace(/^### (.*)$/gm, '<h3 class="text-xl font-bold text-[#FFC62A] mt-8 mb-4">$1</h3>')
                  .replace(/^#### (.*)$/gm, '<h4 class="text-lg font-bold text-[#FFC62A] mt-6 mb-3">$1</h4>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#FFC62A]">$1</strong>')
                  .replace(/^- (.*)$/gm, '<li class="text-[#9CA3AF] ml-4 mb-1">$1</li>')
                  .replace(/\n\n/g, '<br/><br/>')
              }} />
            </div>

            <div className="flex items-center gap-2 mt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs bg-[#1F2937] text-[#9CA3AF] rounded-full border border-[#374151]/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </main>
  );
}
