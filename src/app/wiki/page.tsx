"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  Map,
  Skull,
  Target,
  Swords,
  Users,
  ScrollText,
  Flame,
  Zap,
  Shield,
  Crown,
  Award,
  Heart,
  MapPin,
  ChevronRight,
  Swords as WeaponsIcon,
  Gem,
  Compass,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WIKI_CATEGORIES = [
  {
    icon: <Map className="w-8 h-8" />,
    title: "World Map",
    description: "Explore the complete interactive world map with all locations, NPCs, and points of interest.",
    href: "/wiki/map",
    color: "#3B82F6",
    count: "150+ locations",
  },
  {
    icon: <Skull className="w-8 h-8" />,
    title: "Bosses",
    description: "All world bosses with loot tables, respawn timers, tactics, and resistance data.",
    href: "/wiki/bosses",
    color: "#EF4444",
    count: "45+ bosses",
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Monsters",
    description: "Complete bestiary with stats, drops, locations, and charm information.",
    href: "/wiki/monsters",
    color: "#A855F7",
    count: "300+ monsters",
  },
  {
    icon: <Swords className="w-8 h-8" />,
    title: "Items",
    description: "All items with stats, crafting recipes, NPC prices, and imbument slots.",
    href: "/wiki/items",
    color: "#FFC62A",
    count: "2000+ items",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "NPCs",
    description: "All NPCs with their locations, services, dialogues, and quest availability.",
    href: "/wiki/npcs",
    color: "#22C55E",
    count: "120+ NPCs",
  },
  {
    icon: <ScrollText className="w-8 h-8" />,
    title: "Quests",
    description: "Complete walkthroughs for all quests with requirements, rewards, and step-by-step guides.",
    href: "/wiki/quests",
    color: "#FF8A00",
    count: "80+ quests",
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Achievements",
    description: "All achievements with unlock requirements and point values.",
    href: "/wiki/achievements",
    color: "#FFD966",
    count: "200+ achievements",
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: "The Forge",
    description: "Complete Forge system guide with upgrade materials and success rates.",
    href: "/wiki/forge",
    color: "#FF8A00",
    count: "Complete guide",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Imbuements",
    description: "All imbuements with materials, stats, and best gear combinations.",
    href: "/wiki/imbuements",
    color: "#3B82F6",
    count: "20+ imbuements",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Charms",
    description: "All charms with effects, unlock requirements, and bestiary information.",
    href: "/wiki/charms",
    color: "#22C55E",
    count: "15+ charms",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Bestiary",
    description: "Complete bestiary entries with kill counts, unlocks, and charm information.",
    href: "/wiki/bestiary",
    color: "#EF4444",
    count: "Complete data",
  },
  {
    icon: <Crown className="w-8 h-8" />,
    title: "Wheel of Destiny",
    description: "Wheel of Destiny system with all bonuses, costs, and optimal builds.",
    href: "/wiki/wheel",
    color: "#FFC62A",
    count: "Complete guide",
  },
];

export default function WikiPage() {
  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Complete Database</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">
              Azonera Wiki
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Your comprehensive guide to everything in the world of Azonera. From items to bosses, we&apos;ve got you covered.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: <Compass className="w-4 h-4" />, label: "Map", href: "/wiki/map" },
            { icon: <Skull className="w-4 h-4" />, label: "Bosses", href: "/wiki/bosses" },
            { icon: <Target className="w-4 h-4" />, label: "Monsters", href: "/wiki/monsters" },
            { icon: <Swords className="w-4 h-4" />, label: "Items", href: "/wiki/items" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-2 glass px-4 py-2 rounded-lg text-sm text-[#9CA3AF] hover:text-[#FFC62A] hover:border-[#FFC62A]/30 transition-all"
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {WIKI_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={cat.href}
                className="glass rounded-xl p-6 card-hover group block h-full"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${cat.color}15`, color: cat.color }}
                >
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors flex items-center gap-2">
                  {cat.title}
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed mb-3">
                  {cat.description}
                </p>
                <span className="text-xs font-medium" style={{ color: cat.color }}>
                  {cat.count}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
