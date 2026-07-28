"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  Search,
  Heart,
  Zap,
  Shield,
  Map,
  ChevronRight,
  ArrowLeft,
  Star,
  Swords,
  Eye,
  Filter,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MONSTERS = [
  { name: "Dragon", level: 50, health: 1200, exp: 700, race: "Dragon", element: "Fire", difficulty: "medium", location: "Dragon Lair" },
  { name: "Demon", level: 280, health: 35000, exp: 12000, race: "Demon", element: "Physical", difficulty: "hard", location: "Demon Tower" },
  { name: "Warlock", level: 200, health: 18000, exp: 6000, race: "Demon", element: "Energy", difficulty: "hard", location: "Warlock Tower" },
  { name: "Dragon Lord", level: 300, health: 45000, exp: 15000, race: "Dragon", element: "Fire", difficulty: "extreme", location: "Dragon Lair" },
  { name: "Hero", level: 180, health: 12000, exp: 4500, race: "Human", element: "Physical", difficulty: "medium", location: "Hero Cave" },
  { name: "Giant Spider", level: 120, health: 5500, exp: 2200, race: "Insect", element: "Physical", difficulty: "medium", location: "Spider Cave" },
  { name: "Lich", level: 250, health: 25000, exp: 9000, race: "Undead", element: "Death", difficulty: "hard", location: "Crypt of Shadows" },
  { name: "Medusa", level: 180, health: 9000, exp: 3500, race: "Reptile", element: "Physical", difficulty: "medium", location: "Medusa Temple" },
  { name: "Frost Giant", level: 160, health: 7500, exp: 3000, race: "Giant", element: "Ice", difficulty: "medium", location: "Frozen Peak" },
  { name: "Ancient Scarab", level: 200, health: 14000, exp: 5000, race: "Insect", element: "Earth", difficulty: "hard", location: "Ancient Temple" },
  { name: "Hydra", level: 220, health: 16000, exp: 5500, race: "Reptile", element: "Physical", difficulty: "hard", location: "Swamp of Sorrows" },
  { name: "Serpent Spawn", level: 150, health: 6800, exp: 2500, race: "Reptile", element: "Physical", difficulty: "medium", location: "Serpent Island" },
];

const RACES = ["all", ...Array.from(new Set(MONSTERS.map((m) => m.race)))];

export default function MonstersPage() {
  const [search, setSearch] = useState("");
  const [raceFilter, setRaceFilter] = useState("all");

  const filtered = MONSTERS.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesRace = raceFilter === "all" || m.race === raceFilter;
    return matchesSearch && matchesRace;
  });

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
            <Link href="/wiki" className="hover:text-[#FFC62A] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Wiki
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#FFC62A]">Monsters</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4 flex items-center justify-center gap-3">
              <Target className="w-10 h-10" />
              Monsters
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Complete bestiary with stats, drops, and locations.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search monsters..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-10"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {RACES.map((r) => (
              <button
                key={r}
                onClick={() => setRaceFilter(r)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                  raceFilter === r
                    ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                    : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A]"
                }`}
              >
                {r === "all" ? "All" : r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Table */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="hidden md:grid grid-cols-7 gap-4 px-6 py-3 border-b border-[#374151]/30 text-xs text-[#6B7280] uppercase tracking-wider font-medium">
            <div className="col-span-2">Monster</div>
            <div>Level</div>
            <div>Health</div>
            <div>Experience</div>
            <div>Race</div>
            <div>Location</div>
          </div>
          <div className="divide-y divide-[#374151]/20">
            {filtered.map((monster, i) => (
              <motion.div
                key={monster.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="grid grid-cols-2 md:grid-cols-7 gap-4 px-6 py-4 hover:bg-[#FFC62A]/5 transition-colors group cursor-pointer items-center"
              >
                <div className="col-span-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#EF4444]/50">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#F9FAFB] group-hover:text-[#FFC62A] transition-colors">
                      {monster.name}
                    </span>
                    <div className="text-[10px] text-[#6B7280] md:hidden">{monster.element}</div>
                  </div>
                </div>
                <div className="text-sm text-[#FFC62A] font-medium">{monster.level}</div>
                <div className="text-sm text-[#22C55E]">{monster.health.toLocaleString()}</div>
                <div className="text-sm text-[#FF8A00]">{monster.exp.toLocaleString()}</div>
                <div className="text-sm text-[#A855F7] hidden md:block">{monster.race}</div>
                <div className="text-xs text-[#9CA3AF] hidden md:block truncate">{monster.location}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Target className="w-16 h-16 text-[#374151] mx-auto mb-4" />
            <p className="text-[#6B7280] text-lg">No monsters found.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
