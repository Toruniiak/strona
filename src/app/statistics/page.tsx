"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  Skull,
  Heart,
  Shield,
  Trophy,
  Swords,
  Target,
  Flame,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Clock,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STATS = [
  { label: "Total Players", value: "12,458", change: "+234 this week", trend: "up", icon: <Users className="w-6 h-6" />, color: "#3B82F6" },
  { label: "Players Online", value: "127", change: "Peak: 342", trend: "up", icon: <Globe className="w-6 h-6" />, color: "#22C55E" },
  { label: "Total Kills", value: "1,245,678", change: "+12,345 this week", trend: "up", icon: <Swords className="w-6 h-6" />, color: "#EF4444" },
  { label: "Total Deaths", value: "456,789", change: "+3,456 this week", trend: "up", icon: <Skull className="w-6 h-6" />, color: "#A855F7" },
  { label: "Active Guilds", value: "89", change: "+5 this month", trend: "up", icon: <Shield className="w-6 h-6" />, color: "#FFC62A" },
  { label: "Highest Level", value: "523", change: "DragonSlayer99", trend: "up", icon: <Trophy className="w-6 h-6" />, color: "#FF8A00" },
];

const TOP_KILLS = [
  { name: "Dragon Lord", kills: 45230, trend: "+1,230" },
  { name: "Demon", kills: 38920, trend: "+890" },
  { name: "Warlock", kills: 32150, trend: "+567" },
  { name: "Frost Giant", kills: 28700, trend: "+423" },
  { name: "Lich", kills: 24300, trend: "+312" },
];

const TOP_DEATHS = [
  { killer: "Dragon Lord", deaths: 1234, trend: "+45" },
  { killer: "Demon", deaths: 987, trend: "+23" },
  { killer: "Warlock", deaths: 876, trend: "+18" },
  { killer: "Gorgon Queen", deaths: 654, trend: "+12" },
  { killer: "The Void Sovereign", deaths: 543, trend: "+8" },
];

const PVP_STATS = [
  { vocation: "Knight", kills: 34567, deaths: 12345, kd: "2.80" },
  { vocation: "Paladin", kills: 28901, deaths: 11234, kd: "2.57" },
  { vocation: "Sorcerer", kills: 22345, deaths: 15678, kd: "1.43" },
  { vocation: "Druid", kills: 18765, deaths: 13456, kd: "1.39" },
];

const VOCATION_COLORS: Record<string, string> = {
  Knight: "#EF4444",
  Paladin: "#22C55E",
  Sorcerer: "#3B82F6",
  Druid: "#A855F7",
};

export default function StatisticsPage() {
  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <BarChart3 className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Analytics</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">Server Statistics</h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Comprehensive statistics and analytics for the Azonera world.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-8">
        {/* Overview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5 card-hover text-center"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: `${stat.color}15`, color: stat.color }}
              >
                {stat.icon}
              </div>
              <div className="text-xl font-black text-[#FFC62A] mb-1">{stat.value}</div>
              <div className="text-xs text-[#6B7280] mb-1">{stat.label}</div>
              <div className="text-[10px] text-[#22C55E]">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Most Killed Monsters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#374151]/30 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2">
                <Skull className="w-5 h-5 text-[#EF4444]" />
                Most Killed Monsters
              </h2>
              <Link href="/statistics/kills" className="text-xs text-[#FFC62A] hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-[#374151]/20">
              {TOP_KILLS.map((item, i) => (
                <div key={item.name} className="px-6 py-3 flex items-center justify-between hover:bg-[#FFC62A]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#6B7280] w-5">#{i + 1}</span>
                    <span className="text-sm text-[#F9FAFB]">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#FFC62A]">{item.kills.toLocaleString()}</span>
                    <span className="text-[10px] text-[#22C55E] ml-2">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Most Deadly Monsters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#374151]/30 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#EF4444]" />
                Most Deadly Monsters
              </h2>
              <Link href="/statistics/deaths" className="text-xs text-[#FFC62A] hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-[#374151]/20">
              {TOP_DEATHS.map((item, i) => (
                <div key={item.killer} className="px-6 py-3 flex items-center justify-between hover:bg-[#EF4444]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#6B7280] w-5">#{i + 1}</span>
                    <span className="text-sm text-[#F9FAFB]">{item.killer}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#EF4444]">{item.deaths.toLocaleString()}</span>
                    <span className="text-[10px] text-[#EF4444] ml-2">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PvP Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-[#374151]/30">
            <h2 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2">
              <Swords className="w-5 h-5 text-[#FFC62A]" />
              PvP Statistics by Vocation
            </h2>
          </div>
          <div className="divide-y divide-[#374151]/20">
            {PVP_STATS.map((stat) => (
              <div key={stat.vocation} className="px-6 py-4 flex items-center gap-4">
                <div className="w-24">
                  <span className="text-sm font-bold" style={{ color: VOCATION_COLORS[stat.vocation] }}>
                    {stat.vocation}
                  </span>
                </div>
                <div className="flex-1 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-[#22C55E]">{stat.kills.toLocaleString()}</div>
                    <div className="text-xs text-[#6B7280]">Kills</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#EF4444]">{stat.deaths.toLocaleString()}</div>
                    <div className="text-xs text-[#6B7280]">Deaths</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#FFC62A]">{stat.kd}</div>
                    <div className="text-xs text-[#6B7280]">K/D Ratio</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
