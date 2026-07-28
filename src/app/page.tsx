"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sword,
  Shield,
  Map,
  Skull,
  Trophy,
  Flame,
  Target,
  Crosshair,
  Users,
  Crown,
  Zap,
  Globe,
  ArrowRight,
  Clock,
  Eye,
  Calendar,
  ChevronRight,
  Star,
  Swords,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Heart,
  SwordsIcon,
  Download,
  UserPlus,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const NEWS_DATA = [
  {
    id: 1,
    title: "Season 5: The Awakening — Now Live!",
    excerpt: "Discover new zones, bosses, and the legendary Forge system in our biggest update yet.",
    category: "announcement",
    date: "2024-12-15",
    views: 2847,
    pinned: true,
    image: null,
  },
  {
    id: 2,
    title: "Winter Festival Event — Exclusive Rewards",
    excerpt: "Complete special quests and earn unique outfits, mounts, and rare items during the holiday season.",
    category: "event",
    date: "2024-12-12",
    views: 1523,
    pinned: false,
    image: null,
  },
  {
    id: 3,
    title: "Server Maintenance — December 10th",
    excerpt: "Scheduled maintenance to implement critical security patches and performance improvements.",
    category: "maintenance",
    date: "2024-12-10",
    views: 987,
    pinned: false,
    image: null,
  },
];

const FEATURES = [
  {
    icon: <Map className="w-7 h-7" />,
    title: "Real Map World",
    description: "Explore a massive, hand-crafted world map with unique zones, hidden dungeons, and dynamic environments.",
    color: "#3B82F6",
  },
  {
    icon: <Flame className="w-7 h-7" />,
    title: "Canary 15.x Engine",
    description: "Built on the latest Canary engine with modern features, smooth gameplay, and anti-cheat protection.",
    color: "#FF8A00",
  },
  {
    icon: <Swords className="w-7 h-7" />,
    title: "The Forge System",
    description: "Upgrade, enchant, and customize your gear with the legendary Forge system. Create items of ultimate power.",
    color: "#EF4444",
  },
  {
    icon: <Skull className="w-7 h-7" />,
    title: "Epic Bestiary",
    description: "Hunt hundreds of monsters to unlock bestiary entries, charms, and powerful bonus rewards.",
    color: "#A855F7",
  },
  {
    icon: <Crown className="w-7 h-7" />,
    title: "Dynamic Bosses",
    description: "Face challenging bosses with unique mechanics, respawn timers, and legendary loot drops.",
    color: "#FFC62A",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Guild Wars & PvP",
    description: "Engage in castle wars, team hunts, and open-world PvP with ranking systems and exclusive rewards.",
    color: "#22C55E",
  },
];

const TOP_PLAYERS = [
  { name: "DragonSlayer99", level: 523, vocation: "knight", guild: "Legends", kills: 15420 },
  { name: "ArcaneMaster", level: 498, vocation: "sorcerer", guild: "Arcane Order", kills: 12890 },
  { name: "HolyPaladin", level: 487, vocation: "paladin", guild: "Light Brigade", kills: 11230 },
  { name: "NatureWrath", level: 465, vocation: "druid", guild: "Nature's Fury", kills: 9870 },
  { name: "ShadowBlade", level: 452, vocation: "knight", guild: "Dark Alliance", kills: 9450 },
];

const RECENT_DEATHS = [
  { victim: "Wanderer123", killer: "Dragon Lord", level: 156, area: "Dragon Lair", time: "2 min ago" },
  { victim: "NoobMaster", killer: "Warlock", level: 89, area: "Dark Caves", time: "5 min ago" },
  { victim: "BraveKnight", killer: "Demon", level: 234, area: "Demon Tower", time: "8 min ago" },
];

const FAQ_DATA = [
  {
    q: "What is Azonera?",
    a: "Azonera is a premium Open Tibia Server running on Canary 15.x with a Real Map, mid-rate experience, and a massive community of dedicated players.",
  },
  {
    q: "How do I download the client?",
    a: "Click the Download button on our homepage. We provide a custom launcher that handles all updates automatically.",
  },
  {
    q: "Is it free to play?",
    a: "Yes! Azonera is completely free to play. We offer optional premium features through our store.",
  },
  {
    q: "What is the experience rate?",
    a: "Azonera runs on a mid-rate experience system (5x). This provides balanced progression without being too grindy.",
  },
  {
    q: "How do I join a guild?",
    a: "Visit the Guilds page to see open guilds or create your own. Guilds can be set to open recruitment or require applications.",
  },
  {
    q: "Can I play on mobile?",
    a: "We support mobile clients including OTClient and other compatible Tibia clients for Android and iOS.",
  },
];

function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    announcement: "bg-[#FFC62A]/10 text-[#FFC62A] border-[#FFC62A]/20",
    event: "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20",
    update: "bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20",
    maintenance: "bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20",
    general: "bg-[#9CA3AF]/10 text-[#9CA3AF] border-[#9CA3AF]/20",
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${styles[category] || styles.general}`}>
      {category}
    </span>
  );
}

function VocationBadge({ vocation }: { vocation: string }) {
  const colors: Record<string, string> = {
    knight: "text-[#EF4444]",
    paladin: "text-[#22C55E]",
    sorcerer: "text-[#3B82F6]",
    druid: "text-[#A855F7]",
  };
  return (
    <span className={`text-xs font-medium uppercase ${colors[vocation] || ""}`}>
      {vocation}
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />
      <Hero />

      {/* News Section */}
      <section id="news" className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <span className="text-xs text-[#FFC62A] uppercase tracking-[0.3em] font-medium mb-3 block">
              Stay Updated
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gradient-gold mb-4">
              Latest News
            </h2>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Keep up with the latest updates, events, and announcements from Azonera.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {NEWS_DATA.map((item, i) => (
              <motion.article
                key={item.id}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl overflow-hidden card-hover group"
              >
                <div className="h-48 bg-gradient-to-br from-[#1F2937] to-[#111827] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFC62A]/5 to-[#FF8A00]/5" />
                  <Swords className="w-16 h-16 text-[#FFC62A]/20" />
                  {item.pinned && (
                    <div className="absolute top-3 right-3 bg-[#FFC62A] text-[#0B0D10] text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                      <Star className="w-3 h-3" /> Pinned
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <CategoryBadge category={item.category} />
                    <span className="text-xs text-[#6B7280] flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6B7280] flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {item.views.toLocaleString()} views
                    </span>
                    <Link
                      href={`/news/${item.id}`}
                      className="text-sm text-[#FFC62A] hover:text-[#FFD966] flex items-center gap-1 transition-colors"
                    >
                      Read more <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 btn-outline-gold text-sm py-2.5 px-6"
            >
              View All News <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Features Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-xs text-[#FFC62A] uppercase tracking-[0.3em] font-medium mb-3 block">
              Why Azonera
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gradient-gold mb-4">
              Premium MMORPG Experience
            </h2>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Built by players, for players. Every feature designed to deliver the ultimate gaming experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-8 card-hover group relative overflow-hidden"
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] opacity-10 transition-opacity group-hover:opacity-20"
                  style={{ background: feature.color }}
                />
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ background: `${feature.color}15`, color: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-[#F9FAFB] mb-3 group-hover:text-[#FFC62A] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Top Players & Recent Kills Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Players */}
            <motion.div {...fadeInUp} className="glass rounded-xl overflow-hidden">
              <div className="p-6 border-b border-[#374151]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFC62A]/10 flex items-center justify-center text-[#FFC62A]">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#F9FAFB]">Top Players</h3>
                      <p className="text-xs text-[#6B7280]">This week&apos;s champions</p>
                    </div>
                  </div>
                  <Link
                    href="/highscores"
                    className="text-sm text-[#FFC62A] hover:text-[#FFD966] flex items-center gap-1 transition-colors"
                  >
                    Full List <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="divide-y divide-[#374151]/20">
                {TOP_PLAYERS.map((player, i) => (
                  <div
                    key={player.name}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-[#FFC62A]/5 transition-colors group"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        i === 0
                          ? "bg-[#FFC62A]/20 text-[#FFC62A]"
                          : i === 1
                          ? "bg-[#9CA3AF]/20 text-[#9CA3AF]"
                          : i === 2
                          ? "bg-[#CD7F32]/20 text-[#CD7F32]"
                          : "bg-[#1F2937] text-[#6B7280]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#F9FAFB] group-hover:text-[#FFC62A] transition-colors truncate">
                          {player.name}
                        </span>
                        <VocationBadge vocation={player.vocation} />
                      </div>
                      <span className="text-xs text-[#6B7280]">Guild: {player.guild}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-[#FFC62A]">Lv. {player.level}</div>
                      <div className="text-xs text-[#6B7280]">{player.kills.toLocaleString()} kills</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Deaths */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="glass rounded-xl overflow-hidden">
              <div className="p-6 border-b border-[#374151]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EF4444]/10 flex items-center justify-center text-[#EF4444]">
                      <Skull className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#F9FAFB]">Recent Deaths</h3>
                      <p className="text-xs text-[#6B7280]">Fallen heroes</p>
                    </div>
                  </div>
                  <Link
                    href="/statistics/deaths"
                    className="text-sm text-[#FFC62A] hover:text-[#FFD966] flex items-center gap-1 transition-colors"
                  >
                    View All <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="divide-y divide-[#374151]/20">
                {RECENT_DEATHS.map((death, i) => (
                  <div
                    key={i}
                    className="px-6 py-4 hover:bg-[#EF4444]/5 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-[#EF4444]">{death.victim}</span>
                      <span className="text-xs text-[#6B7280]">{death.time}</span>
                    </div>
                    <div className="text-sm text-[#9CA3AF]">
                      Killed by <span className="text-[#FFC62A]">{death.killer}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[#6B7280]">
                      <span>Lv. {death.level}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Map className="w-3 h-3" /> {death.area}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Decorative rows for visual fill */}
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={`deco-${i}`}
                  className="px-6 py-3 border-t border-[#374151]/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#1F2937] skeleton" />
                    <div className="flex-1">
                      <div className="h-3 w-24 bg-[#1F2937] rounded skeleton mb-1" />
                      <div className="h-2 w-16 bg-[#1F2937] rounded skeleton" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* CTA Banner */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            {...fadeInUp}
            className="relative rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFC62A]/10 via-[#FF8A00]/10 to-[#FFC62A]/10" />
            <div className="absolute inset-0 bg-[#111827]/80 backdrop-blur-sm" />
            <div className="relative p-10 sm:p-16 text-center">
              <div className="inline-flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-[#FFC62A]" />
                <span className="text-sm text-[#FFC62A] font-medium">Join 12,000+ Players</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-gradient-gold mb-4">
                Ready for Adventure?
              </h2>
              <p className="text-[#9CA3AF] max-w-xl mx-auto mb-8 text-lg">
                Download the client, create your character, and embark on an epic journey through the world of Azonera.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/download"
                  className="flex items-center gap-3 btn-gold text-base px-8 py-4 rounded-xl"
                >
                  <Download className="w-5 h-5" />
                  Download Now
                </Link>
                <Link
                  href="/account/register"
                  className="flex items-center gap-3 btn-outline-gold text-base px-8 py-4 rounded-xl"
                >
                  <UserPlus className="w-5 h-5" />
                  Create Account
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* FAQ Section */}
      <section className="relative py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <span className="text-xs text-[#FFC62A] uppercase tracking-[0.3em] font-medium mb-3 block">
              Help Center
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gradient-gold mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQ_DATA.map((item, i) => (
              <motion.details
                key={i}
                {...stagger}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl group"
              >
                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none text-[#F9FAFB] font-medium hover:text-[#FFC62A] transition-colors">
                  <span>{item.q}</span>
                  <ChevronRight className="w-5 h-5 text-[#6B7280] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-5 text-sm text-[#9CA3AF] leading-relaxed border-t border-[#374151]/20 pt-4">
                  {item.a}
                </div>
              </motion.details>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/support/faq"
              className="inline-flex items-center gap-2 text-sm text-[#FFC62A] hover:text-[#FFD966] transition-colors"
            >
              View All FAQ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
