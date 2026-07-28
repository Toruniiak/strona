"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  UserPlus,
  Users,
  Shield,
  Clock,
  Swords,
  Flame,
  ChevronDown,
  Sparkles,
  Zap,
  Globe,
} from "lucide-react";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  const [onlinePlayers, setOnlinePlayers] = useState(127);
  const [uptime, setUptime] = useState("99.8");

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlinePlayers((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(50, Math.min(300, prev + change));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0">
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10] via-[#111827] to-[#0B0D10]" />

        {/* Animated grid */}
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#FFC62A]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-[#FF8A00]/5 to-transparent" />

        {/* Particles */}
        <ParticleBackground />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#FFC62A]" />
          <span className="text-sm text-[#FFC62A] font-medium">
            Season 5 — The Awakening is LIVE
          </span>
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-2">
            <span className="text-gradient-gold">AZONERA</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#9CA3AF] font-medium tracking-[0.3em] uppercase mb-6">
            Next Generation MMORPG
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Explore a massive real map world built on{" "}
          <span className="text-[#FFC62A] font-semibold">Canary 15.x</span> with mid-rate progression.
          Forge your legend in a world of epic battles, legendary loot, and guild warfare.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/download"
            className="group flex items-center gap-3 btn-gold text-base px-8 py-4 rounded-xl w-full sm:w-auto justify-center"
          >
            <Download className="w-5 h-5 transition-transform group-hover:scale-110" />
            Download Client
            <Zap className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link
            href="/account/register"
            className="group flex items-center gap-3 btn-outline-gold text-base px-8 py-4 rounded-xl w-full sm:w-auto justify-center"
          >
            <UserPlus className="w-5 h-5 transition-transform group-hover:scale-110" />
            Create Account
          </Link>
          <a
            href="https://discord.gg/azonera"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white font-semibold text-base px-8 py-4 rounded-xl transition-all w-full sm:w-auto justify-center hover:shadow-lg hover:shadow-[#5865F2]/25"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            Join Discord
          </a>
        </motion.div>

        {/* Server Status Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16"
        >
          <div className="glass rounded-xl p-5 card-hover group">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#22C55E]/10 text-[#22C55E] mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-[#FFC62A] mb-1">{onlinePlayers}</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Players Online</div>
          </div>
          <div className="glass rounded-xl p-5 card-hover group">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#FFC62A]/10 text-[#FFC62A] mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-[#FFC62A] mb-1">89</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Active Guilds</div>
          </div>
          <div className="glass rounded-xl p-5 card-hover group">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#3B82F6]/10 text-[#3B82F6] mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-[#FFC62A] mb-1">12.4K</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Characters</div>
          </div>
          <div className="glass rounded-xl p-5 card-hover group">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#22C55E]/10 text-[#22C55E] mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-[#22C55E] mb-1">{uptime}%</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Uptime</div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="animate-float"
        >
          <Link
            href="#news"
            className="inline-flex flex-col items-center gap-2 text-[#6B7280] hover:text-[#FFC62A] transition-colors"
          >
            <span className="text-xs uppercase tracking-wider">Explore</span>
            <ChevronDown className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
