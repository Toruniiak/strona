"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Eye,
  ArrowRight,
  Tag,
  Search,
  Filter,
  Clock,
  Newspaper,
  Star,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NEWS_CATEGORIES } from "@/lib/utils";

const ALL_NEWS = [
  {
    id: 1,
    title: "Season 5: The Awakening — Now Live!",
    excerpt: "Discover new zones, bosses, and the legendary Forge system in our biggest update yet. The world of Azonera has been forever changed.",
    content: "",
    category: "announcement",
    author: "Azonera Team",
    date: "2024-12-15",
    views: 2847,
    pinned: true,
    tags: ["season 5", "update", "forge", "new content"],
  },
  {
    id: 2,
    title: "Winter Festival Event — Exclusive Rewards",
    excerpt: "Complete special quests and earn unique outfits, mounts, and rare items during the holiday season. Limited time event!",
    content: "",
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
    excerpt: "Scheduled maintenance to implement critical security patches and performance improvements. Expected downtime: 2 hours.",
    content: "",
    category: "maintenance",
    author: "Technical Team",
    date: "2024-12-10",
    views: 987,
    pinned: false,
    tags: ["maintenance", "security"],
  },
  {
    id: 4,
    title: "New PvP Arena System — Rules & Rewards",
    excerpt: "Introducing our brand new 1v1 and team-based arena system with ELO rankings and seasonal rewards.",
    content: "",
    category: "update",
    author: "Game Master",
    date: "2024-12-08",
    views: 2103,
    pinned: false,
    tags: ["pvp", "arena", "ranking"],
  },
  {
    id: 5,
    title: "Double Experience Weekend Event",
    excerpt: "This weekend enjoy double experience from all sources. Perfect time to level up your characters!",
    content: "",
    category: "event",
    author: "Azonera Team",
    date: "2024-12-05",
    views: 3241,
    pinned: false,
    tags: ["event", "double exp", "weekend"],
  },
  {
    id: 6,
    title: "Patch Notes 5.2.1 — Balance Changes",
    excerpt: "Detailed patch notes covering class balance changes, bug fixes, and quality of life improvements.",
    content: "",
    category: "update",
    author: "Development Team",
    date: "2024-12-01",
    views: 1876,
    pinned: false,
    tags: ["patch notes", "balance", "fixes"],
  },
  {
    id: 7,
    title: "Community Guidelines Update",
    excerpt: "Important updates to our community guidelines regarding fair play and guild conduct.",
    content: "",
    category: "general",
    author: "Community Manager",
    date: "2024-11-28",
    views: 892,
    pinned: false,
    tags: ["rules", "community"],
  },
  {
    id: 8,
    title: "New Boss: The Void Sovereign",
    excerpt: "A fearsome new world boss has appeared in the Void Realm. Only the strongest parties can challenge it.",
    content: "",
    category: "announcement",
    author: "Game Master",
    date: "2024-11-25",
    views: 4521,
    pinned: false,
    tags: ["boss", "new content", "void"],
  },
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNews = ALL_NEWS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Newspaper className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Latest Updates</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">
              News & Updates
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Stay informed with the latest news, events, patch notes, and announcements.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-premium pl-10"
            />
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {NEWS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-sm rounded-lg transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                    : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden card-hover group"
            >
              <div className="h-44 bg-gradient-to-br from-[#1F2937] to-[#111827] flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFC62A]/5 to-transparent" />
                <Newspaper className="w-12 h-12 text-[#FFC62A]/20" />
                {item.pinned && (
                  <div className="absolute top-3 right-3 bg-[#FFC62A] text-[#0B0D10] text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Star className="w-3 h-3" /> Pinned
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${
                    item.category === "announcement"
                      ? "bg-[#FFC62A]/10 text-[#FFC62A] border-[#FFC62A]/20"
                      : item.category === "event"
                      ? "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20"
                      : item.category === "update"
                      ? "bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20"
                      : item.category === "maintenance"
                      ? "bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20"
                      : "bg-[#9CA3AF]/10 text-[#9CA3AF] border-[#9CA3AF]/20"
                  }`}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {item.views.toLocaleString()}
                  </span>
                  <span>•</span>
                  <span>{item.author}</span>
                </div>
                <h2 className="text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors line-clamp-2">
                  {item.title}
                </h2>
                <p className="text-sm text-[#9CA3AF] line-clamp-3 mb-4">
                  {item.excerpt}
                </p>
                <div className="flex items-center gap-2 flex-wrap mb-4">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] bg-[#1F2937] text-[#6B7280] rounded-full border border-[#374151]/30"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/news/${item.id}`}
                  className="inline-flex items-center gap-1 text-sm text-[#FFC62A] hover:text-[#FFD966] transition-colors font-medium"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-20">
            <Newspaper className="w-16 h-16 text-[#374151] mx-auto mb-4" />
            <p className="text-[#6B7280] text-lg">No news articles found.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
