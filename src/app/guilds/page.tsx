"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Search,
  Users,
  Trophy,
  Swords,
  Crown,
  ChevronRight,
  ArrowRight,
  Star,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const GUILDS = [
  { id: 1, name: "Legends", members: 52, level: 45, motd: "By blood and iron, we conquer!", warWins: 24, warLosses: 3, founded: "2024-01-15", openJoin: false },
  { id: 2, name: "Arcane Order", members: 38, level: 38, motd: "Knowledge is the ultimate power.", warWins: 18, warLosses: 5, founded: "2024-02-20", openJoin: true },
  { id: 3, name: "Light Brigade", members: 45, level: 42, motd: "The light shall guide us!", warWins: 21, warLosses: 7, founded: "2024-01-28", openJoin: false },
  { id: 4, name: "Dark Alliance", members: 35, level: 36, motd: "In shadows, we thrive.", warWins: 15, warLosses: 8, founded: "2024-03-05", openJoin: true },
  { id: 5, name: "Nature's Fury", members: 41, level: 40, motd: "The earth fights back!", warWins: 19, warLosses: 4, founded: "2024-02-10", openJoin: false },
  { id: 6, name: "Iron Wall", members: 48, level: 44, motd: "Unbreakable. Unstoppable.", warWins: 22, warLosses: 2, founded: "2024-01-08", openJoin: false },
  { id: 7, name: "Phoenix Rising", members: 33, level: 34, motd: "From ashes, we rise stronger.", warWins: 12, warLosses: 9, founded: "2024-04-01", openJoin: true },
  { id: 8, name: "Storm Callers", members: 29, level: 31, motd: "Let the thunder roar!", warWins: 10, warLosses: 6, founded: "2024-03-15", openJoin: true },
];

export default function GuildsPage() {
  const [search, setSearch] = useState("");

  const filtered = GUILDS.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.motd.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Guild Hall</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">Guilds</h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Browse all guilds, find your allies, and forge your legacy.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="relative w-full sm:w-80 mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search guilds..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((guild, i) => (
            <motion.div
              key={guild.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-6 card-hover group"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FFC62A]/20 to-[#FF8A00]/20 flex items-center justify-center text-[#FFC62A] font-black text-xl flex-shrink-0">
                  {guild.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-[#F9FAFB] group-hover:text-[#FFC62A] transition-colors">
                      {guild.name}
                    </h3>
                    {guild.openJoin && (
                      <span className="px-2 py-0.5 text-[10px] bg-[#22C55E]/10 text-[#22C55E] rounded-full border border-[#22C55E]/20">
                        Open
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#9CA3AF] italic mb-2">&ldquo;{guild.motd}&rdquo;</p>
                  <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {guild.members} members</span>
                    <span className="flex items-center gap-1"><Trophy className="w-3 h-3" /> Lv. {guild.level}</span>
                    <span className="flex items-center gap-1"><Swords className="w-3 h-3" /> {guild.warWins}W / {guild.warLosses}L</span>
                  </div>
                </div>
                <Link
                  href={`/guilds/${guild.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="btn-outline-gold text-sm py-2 px-4 flex items-center gap-1"
                >
                  View <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
