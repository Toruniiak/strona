"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Shield,
  Clock,
  Users,
  Server,
  Activity,
  Zap,
  Check,
  X,
  ArrowRight,
  RefreshCw,
  Heart,
  Wifi,
  HardDrive,
  Cpu,
  Database,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SERVERS = [
  { name: "Azonera Main", status: "online", ip: "play.azonera.pl", port: 7171, online: 127, uptime: "99.8%", location: "EU-West" },
  { name: "Azonera Test", status: "online", ip: "test.azonera.pl", port: 7172, online: 12, uptime: "98.5%", location: "EU-West" },
];

const SERVICES = [
  { name: "Game Server", status: "online", latency: "12ms" },
  { name: "Login Server", status: "online", latency: "8ms" },
  { name: "Website", status: "online", latency: "45ms" },
  { name: "API", status: "online", latency: "23ms" },
  { name: "Discord Bot", status: "online", latency: "15ms" },
  { name: "Backup System", status: "online", latency: "-" },
];

const HISTORY = [
  { time: "00:00", status: "online" },
  { time: "04:00", status: "online" },
  { time: "08:00", status: "online" },
  { time: "12:00", status: "online" },
  { time: "16:00", status: "online" },
  { time: "20:00", status: "online" },
];

export default function StatusPage() {
  const [lastChecked, setLastChecked] = useState("Just now");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastChecked("Just now");
    }, 1500);
  };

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
              <Activity className="w-4 h-4 text-[#22C55E]" />
              <span className="text-sm text-[#22C55E]">All Systems Operational</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">Server Status</h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto mb-6">
              Real-time server status and performance metrics.
            </p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-sm text-[#6B7280]">Last checked: {lastChecked}</span>
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 text-sm text-[#FFC62A] hover:text-[#FFD966] transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-8">
        {/* Overall Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E]">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F9FAFB]">All Systems Operational</h2>
              <p className="text-xs text-[#9CA3AF]">All services are running normally</p>
            </div>
          </div>

          {/* Uptime Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2">
              <span>30-day uptime</span>
              <span className="text-[#22C55E] font-medium">99.8%</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-8 rounded-sm bg-[#22C55E] hover:bg-[#16A34A] transition-colors cursor-default"
                  title={`Day ${i + 1}: 100% uptime`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Servers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-[#374151]/30">
            <h2 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2">
              <Server className="w-5 h-5 text-[#FFC62A]" />
              Servers
            </h2>
          </div>
          <div className="divide-y divide-[#374151]/20">
            {SERVERS.map((server) => (
              <div key={server.name} className="px-6 py-4 hover:bg-[#FFC62A]/5 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${server.status === "online" ? "bg-[#22C55E]" : "bg-[#EF4444]"}`} />
                    <div>
                      <h3 className="font-semibold text-[#F9FAFB]">{server.name}</h3>
                      <p className="text-xs text-[#6B7280]">{server.ip}:{server.port}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#FFC62A]">{server.online} players</div>
                    <div className="text-xs text-[#6B7280]">{server.uptime} uptime</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-[#374151]/30">
            <h2 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2">
              <Wifi className="w-5 h-5 text-[#FFC62A]" />
              Services
            </h2>
          </div>
          <div className="divide-y divide-[#374151]/20">
            {SERVICES.map((service) => (
              <div key={service.name} className="px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${service.status === "online" ? "bg-[#22C55E]" : "bg-[#EF4444]"}`} />
                  <span className="text-sm text-[#F9FAFB]">{service.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#6B7280]">{service.latency}</span>
                  <span className={`text-xs font-medium ${service.status === "online" ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                    {service.status === "online" ? "Operational" : "Down"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Server Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: <Users className="w-5 h-5" />, label: "Players Online", value: "127", color: "#22C55E" },
            { icon: <Clock className="w-5 h-5" />, label: "Next Save", value: "4h 32m", color: "#3B82F6" },
            { icon: <Shield className="w-5 h-5" />, label: "Guild Wars", value: "2 Active", color: "#EF4444" },
            { icon: <Zap className="w-5 h-5" />, label: "Server Rate", value: "5x", color: "#FFC62A" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-5 text-center card-hover">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: `${stat.color}15`, color: stat.color }}
              >
                {stat.icon}
              </div>
              <div className="text-lg font-bold text-[#FFC62A]">{stat.value}</div>
              <div className="text-xs text-[#6B7280]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
