"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Skull,
  Search,
  Filter,
  Map,
  Clock,
  Heart,
  Shield,
  Swords,
  Star,
  ChevronRight,
  Eye,
  Zap,
  ArrowLeft,
  Crown,
  Target,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "#22C55E",
  medium: "#FFC62A",
  hard: "#FF8A00",
  extreme: "#EF4444",
  legendary: "#A855F7",
};

const BOSSES = [
  {
    id: 1,
    name: "Dragon Lord",
    slug: "dragon-lord",
    level: 300,
    health: 45000,
    exp: 15000,
    race: "Dragon",
    difficulty: "hard",
    respawn: "24h",
    location: "Dragon Lair, Mountain",
    bestiaryClass: "Dragon",
    loot: ["Dragon Scale Mail", "Dragon Sabre", "Magic Plate Armor", "4000-6000 Gold"],
    abilities: ["Fire Wave", "Fireball", "Flame Breath"],
    tactics: "Use fire protection potions. Keep distance and use ranged attacks.",
    occurrence: "normal",
  },
  {
    id: 2,
    name: "Demon",
    slug: "demon",
    level: 280,
    health: 35000,
    exp: 12000,
    race: "Demon",
    difficulty: "hard",
    respawn: "12h",
    location: "Demon Tower, Hellfire Core",
    bestiaryClass: "Demon",
    loot: ["Demon Helmet", "Demon Armor", "Magic Plate Armor", "3000-5000 Gold"],
    abilities: ["Hellstorm", "Fireball", "Demon Wave"],
    tactics: "Bring high fire and physical protection. Team up for safety.",
    occurrence: "normal",
  },
  {
    id: 3,
    name: "The Void Sovereign",
    slug: "void-sovereign",
    level: 500,
    health: 120000,
    exp: 50000,
    race: "Void",
    difficulty: "legendary",
    respawn: "72h",
    location: "Void Realm, Dimension X",
    bestiaryClass: "Void",
    loot: ["Void Crown", "Sovereign's Blade", "Eternal Armor", "10000-15000 Gold"],
    abilities: ["Void Nova", "Dimensional Rift", "Soul Drain", "Void Shield"],
    tactics: "Requires full party of 5. Bring supreme health potions. Interrupt Void Nova.",
    occurrence: "daily",
  },
  {
    id: 4,
    name: "Ancient Lich",
    slug: "ancient-lich",
    level: 350,
    health: 55000,
    exp: 20000,
    race: "Undead",
    difficulty: "extreme",
    respawn: "48h",
    location: "Crypt of Shadows, Dark Realm",
    bestiaryClass: "Undead",
    loot: ["Lich's Crown", "Necromancer's Robe", "Ancient Tome", "5000-8000 Gold"],
    abilities: ["Death Ray", "Summon Undead", "Curse of Weakness", "Life Drain"],
    tactics: "Kill summoned minions quickly. High death protection recommended.",
    occurrence: "normal",
  },
  {
    id: 5,
    name: "Gorgon Queen",
    slug: "gorgon-queen",
    level: 320,
    health: 48000,
    exp: 18000,
    race: "Reptile",
    difficulty: "hard",
    respawn: "24h",
    location: "Medusa's Temple, Serpent Island",
    bestiaryClass: "Reptile",
    loot: ["Gorgon Shield", "Medusa Staff", "Snake Skin Armor", "4000-7000 Gold"],
    abilities: ["Stone Gaze", "Poison Wave", "Tail Whip"],
    tactics: "Avoid looking directly during Stone Gaze. Bring poison protection.",
    occurrence: "normal",
  },
  {
    id: 6,
    name: "Warlock Prime",
    slug: "warlock-prime",
    level: 400,
    health: 80000,
    exp: 30000,
    race: "Demon",
    difficulty: "extreme",
    respawn: "48h",
    location: "Arcane Sanctum, Warlock Tower",
    bestiaryClass: "Demon",
    loot: ["Archmage Staff", "Void Walker Boots", "Arcane Crystal", "7000-10000 Gold"],
    abilities: ["Arcane Storm", "Mana Drain", "Teleport", "Summon Imps"],
    tactics: "Destroy mana crystals in the room. Keep moving to avoid Arcane Storm.",
    occurrence: "normal",
  },
  {
    id: 7,
    name: "Frost Giant King",
    slug: "frost-giant-king",
    level: 380,
    health: 72000,
    exp: 25000,
    race: "Giant",
    difficulty: "hard",
    respawn: "24h",
    location: "Frozen Peak, Ice Cavern",
    bestiaryClass: "Giant",
    loot: ["Frost Giant Axe", "Frozen Shield", "Ice Crystal Armor", "6000-9000 Gold"],
    abilities: ["Frost Slam", "Ice Breath", "Ground Pound", "Frozen Wave"],
    tactics: "Use fire weapons. Watch for the ground pound AoE indicator.",
    occurrence: "normal",
  },
  {
    id: 8,
    name: "Shadow Assassin",
    slug: "shadow-assassin",
    level: 290,
    health: 32000,
    exp: 10000,
    race: "Human",
    difficulty: "medium",
    respawn: "12h",
    location: "Shadow Guild, Dark District",
    bestiaryClass: "Human",
    loot: ["Shadow Blade", "Cloak of Shadows", "Assassin Ring", "3000-5000 Gold"],
    abilities: ["Backstab", "Shadow Step", "Poison Blade", "Smoke Bomb"],
    tactics: "Use area attacks to reveal during stealth. High detection helps.",
    occurrence: "normal",
  },
];

const DIFFICULTY_FILTER = ["all", "easy", "medium", "hard", "extreme", "legendary"];

export default function BossesPage() {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filtered = BOSSES.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.race.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficultyFilter === "all" || b.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
            <Link href="/wiki" className="hover:text-[#FFC62A] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Wiki
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#FFC62A]">Bosses</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4 flex items-center justify-center gap-3">
              <Skull className="w-10 h-10" />
              Bosses
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              All world bosses with loot, tactics, and respawn information.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search bosses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-10"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {DIFFICULTY_FILTER.map((d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                  difficultyFilter === d
                    ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                    : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A]"
                }`}
              >
                {d === "all" ? "All" : d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Boss Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((boss, i) => (
            <motion.div
              key={boss.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden card-hover group"
            >
              {/* Image area */}
              <div className="h-40 bg-gradient-to-br from-[#1F2937] to-[#111827] flex items-center justify-center relative">
                <Skull className="w-14 h-14 text-[#EF4444]/30" />
                <div
                  className="absolute top-3 right-3 px-2 py-1 text-xs font-bold rounded-md capitalize"
                  style={{
                    background: `${DIFFICULTY_COLORS[boss.difficulty]}15`,
                    color: DIFFICULTY_COLORS[boss.difficulty],
                    border: `1px solid ${DIFFICULTY_COLORS[boss.difficulty]}30`,
                  }}
                >
                  {boss.difficulty}
                </div>
                {boss.occurrence === "daily" && (
                  <div className="absolute top-3 left-3 bg-[#A855F7]/20 text-[#A855F7] text-xs font-bold px-2 py-1 rounded-md border border-[#A855F7]/30">
                    Daily Boss
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors">
                  {boss.name}
                </h3>
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                    <Target className="w-3 h-3 text-[#EF4444]" /> Lv. {boss.level}
                  </div>
                  <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                    <Heart className="w-3 h-3 text-[#22C55E]" /> {boss.health.toLocaleString()} HP
                  </div>
                  <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                    <Zap className="w-3 h-3 text-[#FFC62A]" /> {boss.exp.toLocaleString()} EXP
                  </div>
                  <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                    <Clock className="w-3 h-3 text-[#3B82F6]" /> {boss.respawn}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-3">
                  <Map className="w-3 h-3" /> {boss.location}
                </div>

                {/* Loot Preview */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {boss.loot.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 text-[10px] bg-[#FFC62A]/5 text-[#FFC62A] rounded border border-[#FFC62A]/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/wiki/bosses/${boss.slug}`}
                  className="inline-flex items-center gap-1 text-sm text-[#FFC62A] hover:text-[#FFD966] transition-colors font-medium"
                >
                  View Details <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Skull className="w-16 h-16 text-[#374151] mx-auto mb-4" />
            <p className="text-[#6B7280] text-lg">No bosses found.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
