"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Trophy,
  Shield,
  Swords,
  Crown,
  Target,
  Medal,
  Filter,
  ChevronDown,
  ArrowRight,
  Users,
  Star,
  Flame,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CATEGORIES = [
  { id: "experience", label: "Experience", icon: <Flame className="w-4 h-4" /> },
  { id: "level", label: "Level", icon: <Star className="w-4 h-4" /> },
  { id: "kills", label: "PvP Kills", icon: <Swords className="w-4 h-4" /> },
  { id: "guilds", label: "Guilds", icon: <Shield className="w-4 h-4" /> },
];

const VOCATIONS = [
  { id: "all", label: "All Vocations" },
  { id: "knight", label: "Knights", color: "#EF4444" },
  { id: "paladin", label: "Paladins", color: "#22C55E" },
  { id: "sorcerer", label: "Sorcerers", color: "#3B82F6" },
  { id: "druid", label: "Druids", color: "#A855F7" },
];

const MOCK_PLAYERS = [
  { rank: 1, name: "DragonSlayer99", level: 523, vocation: "knight", guild: "Legends", value: 28471234 },
  { rank: 2, name: "ArcaneMaster", level: 498, vocation: "sorcerer", guild: "Arcane Order", value: 25123456 },
  { rank: 3, name: "HolyPaladin", level: 487, vocation: "paladin", guild: "Light Brigade", value: 23987654 },
  { rank: 4, name: "NatureWrath", level: 465, vocation: "druid", guild: "Nature's Fury", value: 21456789 },
  { rank: 5, name: "ShadowBlade", level: 452, vocation: "knight", guild: "Dark Alliance", value: 19876543 },
  { rank: 6, name: "FireStorm", level: 441, vocation: "sorcerer", guild: "Phoenix Rising", value: 18765432 },
  { rank: 7, name: "SteelGuardian", level: 438, vocation: "knight", guild: "Iron Wall", value: 17654321 },
  { rank: 8, name: "WindRunner", level: 432, vocation: "paladin", guild: "Swift Arrows", value: 16543210 },
  { rank: 9, name: "IceQueen", level: 428, vocation: "druid", guild: "Frost Wolves", value: 15432109 },
  { rank: 10, name: "BloodKnight", level: 425, vocation: "knight", guild: "Crimson Dawn", value: 14321098 },
  { rank: 11, name: "ThunderMage", level: 420, vocation: "sorcerer", guild: "Storm Callers", value: 13210987 },
  { rank: 12, name: "GreenArrow", level: 415, vocation: "paladin", guild: "Rangers", value: 12109876 },
  { rank: 13, name: "EarthShaker", level: 412, vocation: "druid", guild: "Nature's Fury", value: 11098765 },
  { rank: 14, name: "WarHammer", level: 408, vocation: "knight", guild: "Battle Fury", value: 10987654 },
  { rank: 15, name: "DarkSorcerer", level: 405, vocation: "sorcerer", guild: "Shadow Council", value: 9876543 },
];

const VOCATION_COLORS: Record<string, string> = {
  knight: "#EF4444",
  paladin: "#22C55E",
  sorcerer: "#3B82F6",
  druid: "#A855F7",
};

export default function HighscoresPage() {
  const [activeCategory, setActiveCategory] = useState("experience");
  const [activeVocation, setActiveVocation] = useState("all");

  const filteredPlayers = MOCK_PLAYERS.filter(
    (p) => activeVocation === "all" || p.vocation === activeVocation
  );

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
              <Trophy className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Rankings</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">
              Highscores
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              See who dominates the leaderboards. Track the top players, guilds, and PvP champions.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm rounded-lg transition-all ${
                activeCategory === cat.id
                  ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                  : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/10"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Vocation Filter */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {VOCATIONS.map((voc) => (
            <button
              key={voc.id}
              onClick={() => setActiveVocation(voc.id)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all border ${
                activeVocation === voc.id
                  ? "border-[#FFC62A]/50 bg-[#FFC62A]/10 text-[#FFC62A] font-bold"
                  : "border-[#374151]/30 bg-[#1F2937] text-[#6B7280] hover:text-[#9CA3AF]"
              }`}
            >
              {voc.id !== "all" && (
                <span
                  className="inline-block w-2 h-2 rounded-full mr-1.5"
                  style={{ background: voc.color }}
                />
              )}
              {voc.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="glass rounded-xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-[#374151]/30 text-xs text-[#6B7280] uppercase tracking-wider font-medium">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">Player</div>
            <div className="col-span-2 hidden sm:block">Vocation</div>
            <div className="col-span-2 hidden sm:block">Guild</div>
            <div className="col-span-3 text-right">{activeCategory === "kills" ? "Kills" : "Level"}</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#374151]/20">
            {filteredPlayers.map((player) => (
              <div
                key={player.rank}
                className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-[#FFC62A]/5 transition-colors group items-center"
              >
                <div className="col-span-1">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                      player.rank === 1
                        ? "bg-[#FFC62A]/20 text-[#FFC62A]"
                        : player.rank === 2
                        ? "bg-[#9CA3AF]/20 text-[#9CA3AF]"
                        : player.rank === 3
                        ? "bg-[#CD7F32]/20 text-[#CD7F32]"
                        : "bg-[#1F2937] text-[#6B7280]"
                    }`}
                  >
                    {player.rank}
                  </span>
                </div>
                <div className="col-span-4">
                  <span className="font-semibold text-[#F9FAFB] group-hover:text-[#FFC62A] transition-colors">
                    {player.name}
                  </span>
                </div>
                <div className="col-span-2 hidden sm:block">
                  <span
                    className="text-xs font-medium uppercase"
                    style={{ color: VOCATION_COLORS[player.vocation] }}
                  >
                    {player.vocation}
                  </span>
                </div>
                <div className="col-span-2 hidden sm:block">
                  <span className="text-sm text-[#9CA3AF]">{player.guild}</span>
                </div>
                <div className="col-span-3 text-right">
                  <span className="text-sm font-bold text-[#FFC62A]">
                    {activeCategory === "kills"
                      ? (player.value / 1000).toFixed(0) + "K"
                      : player.level.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
