"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Download,
  Monitor,
  Apple,
  Smartphone,
  Shield,
  Zap,
  Clock,
  Check,
  ChevronRight,
  ExternalLink,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CLIENTS = [
  {
    name: "Official Client",
    description: "Our recommended client with auto-updates, anti-cheat, and premium features.",
    platform: "Windows",
    icon: <Monitor className="w-8 h-8" />,
    version: "5.2.1",
    size: "45 MB",
    recommended: true,
    downloadUrl: "#",
    features: ["Auto-updates", "Anti-cheat", "HD Textures", "Custom Skins"],
  },
  {
    name: "OTClient",
    description: "Open-source alternative client for advanced users.",
    platform: "Windows / Linux / macOS",
    icon: <Terminal className="w-8 h-8" />,
    version: "0.6.6",
    size: "32 MB",
    recommended: false,
    downloadUrl: "#",
    features: ["Cross-platform", "Mod Support", "Lightweight", "Open Source"],
  },
  {
    name: "Mobile Client",
    description: "Play on the go with our mobile-optimized client.",
    platform: "Android / iOS",
    icon: <Smartphone className="w-8 h-8" />,
    version: "1.0.0",
    size: "28 MB",
    recommended: false,
    downloadUrl: "#",
    features: ["Touch Controls", "Battery Efficient", "WiFi Optimized", "Push Notifications"],
  },
];

const SYSTEM_REQUIREMENTS = {
  minimum: [
    { label: "OS", value: "Windows 7+" },
    { label: "CPU", value: "Dual Core 2GHz" },
    { label: "RAM", value: "2 GB" },
    { label: "GPU", value: "OpenGL 2.0" },
    { label: "Storage", value: "200 MB" },
    { label: "Network", value: "1 Mbps" },
  ],
  recommended: [
    { label: "OS", value: "Windows 10+" },
    { label: "CPU", value: "Quad Core 3GHz" },
    { label: "RAM", value: "4 GB" },
    { label: "GPU", value: "OpenGL 3.0+" },
    { label: "Storage", value: "500 MB" },
    { label: "Network", value: "5 Mbps" },
  ],
};

const INSTALL_STEPS = [
  { step: 1, title: "Download", description: "Download the official client from above." },
  { step: 2, title: "Install", description: "Run the installer and follow the wizard." },
  { step: 3, title: "Update", description: "The launcher will auto-update to the latest version." },
  { step: 4, title: "Play", description: "Create an account and start your adventure!" },
];

export default function DownloadPage() {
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
              <Download className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Free to Play</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">
              Download Client
            </h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Choose your preferred client and start playing Azonera today. Free to download, free to play.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Clients */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENTS.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass rounded-xl p-8 card-hover relative overflow-hidden ${
                client.recommended ? "border-[#FFC62A]/30" : ""
              }`}
            >
              {client.recommended && (
                <div className="absolute top-4 right-4 bg-[#FFC62A] text-[#0B0D10] text-xs font-bold px-3 py-1 rounded-full">
                  Recommended
                </div>
              )}
              <div className="text-[#FFC62A] mb-4">{client.icon}</div>
              <h3 className="text-xl font-bold text-[#F9FAFB] mb-2">{client.name}</h3>
              <p className="text-sm text-[#9CA3AF] mb-4">{client.description}</p>
              <div className="text-xs text-[#6B7280] mb-4">
                Platform: {client.platform} • v{client.version} • {client.size}
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {client.features.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-1 text-[10px] bg-[#1F2937] text-[#9CA3AF] rounded border border-[#374151]/30 flex items-center gap-1"
                  >
                    <Check className="w-3 h-3 text-[#22C55E]" />
                    {f}
                  </span>
                ))}
              </div>
              <a
                href={client.downloadUrl}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                  client.recommended
                    ? "btn-gold"
                    : "btn-outline-gold"
                }`}
              >
                <Download className="w-4 h-4" />
                Download {client.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Installation Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-20">
        <h2 className="text-2xl font-black text-gradient-gold text-center mb-10">
          Quick Start Guide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTALL_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 text-center relative"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FFC62A]/10 flex items-center justify-center text-[#FFC62A] font-black text-xl mx-auto mb-4">
                {step.step}
              </div>
              <h3 className="text-base font-bold text-[#F9FAFB] mb-2">{step.title}</h3>
              <p className="text-sm text-[#9CA3AF]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* System Requirements */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
        <h2 className="text-2xl font-black text-gradient-gold text-center mb-10">
          System Requirements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(SYSTEM_REQUIREMENTS).map(([type, specs]) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-[#374151]/30">
                <h3 className="font-bold text-[#F9FAFB] capitalize flex items-center gap-2">
                  {type === "minimum" ? (
                    <Shield className="w-4 h-4 text-[#FFC62A]" />
                  ) : (
                    <Zap className="w-4 h-4 text-[#22C55E]" />
                  )}
                  {type} Requirements
                </h3>
              </div>
              <div className="divide-y divide-[#374151]/20">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between px-6 py-3">
                    <span className="text-sm text-[#9CA3AF]">{spec.label}</span>
                    <span className="text-sm font-medium text-[#F9FAFB]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
