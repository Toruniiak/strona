"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Swords,
  Search,
  ChevronRight,
  ArrowLeft,
  Shield,
  Gem,
  Sparkles,
  Coins,
  Star,
  Filter,
  Eye,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ITEM_TYPES = ["all", "weapon", "armor", "shield", "helmet", "boots", "ring", "amulet", "consumable", "quest"];

const ITEMS = [
  { name: "Magic Plate Armor", type: "armor", level: 0, value: 64000, weight: 65, description: "The strongest armor in the game." },
  { name: "Demon Helmet", type: "helmet", level: 200, value: 40000, weight: 32, description: "A helmet crafted from demon remains." },
  { name: "Dragon Scale Mail", type: "armor", level: 150, value: 30000, weight: 55, description: "Armor made from dragon scales." },
  { name: "Royal Axe", type: "weapon", level: 100, value: 20000, weight: 51, description: "A magnificent battle axe." },
  { name: "Assassin Star", type: "weapon", level: 80, value: 8000, weight: 15, description: "Deadly throwing stars used by assassins." },
  { name: "Magma Legs", type: "armor", level: 120, value: 15000, weight: 33, description: "Leg armor forged in volcanic fire." },
  { name: "Boots of Haste", type: "boots", level: 0, value: 40000, weight: 18, description: "Boots that greatly increase movement speed." },
  { name: "Golden Armor", type: "armor", level: 0, value: 10000, weight: 70, description: "A magnificent golden armor." },
  { name: "Platinum Amulet", type: "amulet", level: 0, value: 5000, weight: 6, description: "An amulet made of pure platinum." },
  { name: "Magic Sword", type: "weapon", level: 50, value: 7000, weight: 42, description: "A sword imbued with magical energy." },
  { name: "Demon Shield", type: "shield", level: 200, value: 45000, weight: 65, description: "A powerful shield forged from demon bones." },
  { name: "Ancient Helmet", type: "helmet", level: 0, value: 5000, weight: 30, description: "A mysterious helmet of ancient origin." },
  { name: "Sudden Death Rune", type: "consumable", level: 0, value: 200, weight: 0.21, description: "A deadly magical rune." },
  { name: "Supreme Health Potion", type: "consumable", level: 0, value: 600, weight: 1.4, description: "Restores a large amount of health." },
  { name: "Demonrage Sword", type: "weapon", level: 300, value: 55000, weight: 49, description: "A legendary sword of demonic power." },
];

export default function ItemsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesSearch && matchesType;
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
            <span className="text-[#FFC62A]">Items</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4 flex items-center justify-center gap-3">
              <Swords className="w-10 h-10" />
              Items
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Complete item database with stats, prices, and crafting info.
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
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-10"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {ITEM_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                  typeFilter === t
                    ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                    : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A]"
                }`}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-5 card-hover group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#FFC62A]/50 group-hover:text-[#FFC62A] transition-colors">
                  <Swords className="w-6 h-6" />
                </div>
                <span className="px-2 py-0.5 text-[10px] bg-[#FFC62A]/10 text-[#FFC62A] rounded capitalize border border-[#FFC62A]/20">
                  {item.type}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#F9FAFB] mb-1 group-hover:text-[#FFC62A] transition-colors">
                {item.name}
              </h3>
              <p className="text-xs text-[#9CA3AF] mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  {item.level > 0 && (
                    <span className="flex items-center gap-1 text-[#3B82F6]">
                      <Star className="w-3 h-3" /> Lv. {item.level}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-[#6B7280]">
                    <Eye className="w-3 h-3" /> {item.weight} oz
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[#FFC62A] font-medium">
                  <Coins className="w-3 h-3" /> {item.value.toLocaleString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
