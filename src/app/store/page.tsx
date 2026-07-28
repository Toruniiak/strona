"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Crown,
  Shield,
  Swords,
  Sparkles,
  Star,
  Gem,
  Coins,
  Clock,
  Check,
  ArrowRight,
  Package,
  Gift,
  Zap,
  Heart,
  Eye,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const COIN_PACKAGES = [
  { coins: 250, price: 5, bonus: 0, popular: false },
  { coins: 500, price: 10, bonus: 25, popular: false },
  { coins: 1000, price: 20, bonus: 75, popular: true },
  { coins: 2500, price: 50, bonus: 250, popular: false },
  { coins: 5000, price: 100, bonus: 750, popular: false },
];

const PREMIUM_PACKAGES = [
  {
    name: "7 Days Premium",
    price: 10,
    features: ["Double Experience", "Full Depot Access", "Premium Spells", "Premium Outfits"],
    popular: false,
  },
  {
    name: "30 Days Premium",
    price: 30,
    features: ["Double Experience", "Full Depot Access", "Premium Spells", "Premium Outfits", "Priority Queue", "Exclusive Events"],
    popular: true,
  },
  {
    name: "90 Days Premium",
    price: 75,
    features: ["Double Experience", "Full Depot Access", "Premium Spells", "Premium Outfits", "Priority Queue", "Exclusive Events", "Monthly Gift", "VIP Badge"],
    popular: false,
  },
];

const SHOP_ITEMS = [
  { name: "Gold Dragon Statue", price: 50, category: "Decoration", description: "A majestic golden dragon statue for your house." },
  { name: "Exalted Bundle", price: 200, category: "Consumables", description: "Contains 100 supreme health potions and 50 mana potions." },
  { name: "Rare Mount Token", price: 500, category: "Mounts", description: "Choose one of five rare mounts." },
  { name: "Outfit: Shadow Knight", price: 150, category: "Outfits", description: "Exclusive shadow knight outfit with matching addons." },
  { name: "Outfit: Ice Queen", price: 150, category: "Outfits", description: "Exclusive ice queen outfit with matching addons." },
  { name: "Treasure Map", price: 75, category: "Consumables", description: "Reveals a hidden treasure location on the world map." },
];

export default function StorePage() {
  const [activeTab, setActiveTab] = useState<"coins" | "premium" | "items">("coins");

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
              <ShoppingCart className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Premium Shop</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">Store</h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Get Tibia Coins, Premium status, and exclusive items to enhance your adventure.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex items-center justify-center gap-2">
          {[
            { id: "coins" as const, label: "Tibia Coins", icon: <Coins className="w-4 h-4" /> },
            { id: "premium" as const, label: "Premium", icon: <Crown className="w-4 h-4" /> },
            { id: "items" as const, label: "Items", icon: <Package className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm rounded-xl transition-all ${
                activeTab === tab.id
                  ? "bg-[#FFC62A] text-[#0B0D10] font-bold"
                  : "bg-[#1F2937] text-[#9CA3AF] hover:text-[#FFC62A]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Coins Tab */}
        {activeTab === "coins" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {COIN_PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.coins}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`glass rounded-xl p-6 text-center card-hover relative ${
                  pkg.popular ? "border-[#FFC62A]/30" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFC62A] text-[#0B0D10] text-xs font-bold px-3 py-1 rounded-full">
                    Best Value
                  </div>
                )}
                <Coins className="w-10 h-10 text-[#FFC62A] mx-auto mb-3" />
                <div className="text-2xl font-black text-[#FFC62A] mb-1">{pkg.coins.toLocaleString()}</div>
                <div className="text-xs text-[#9CA3AF] mb-1">Tibia Coins</div>
                {pkg.bonus > 0 && (
                  <div className="text-xs text-[#22C55E] font-medium mb-3">+{pkg.bonus} Bonus</div>
                )}
                <div className="text-lg font-bold text-[#F9FAFB] mb-4">€{pkg.price}</div>
                <button className="w-full btn-gold text-sm py-2.5">
                  Buy Now
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {/* Premium Tab */}
        {activeTab === "premium" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {PREMIUM_PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-xl p-8 card-hover relative ${
                  pkg.popular ? "border-[#FFC62A]/30" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFC62A] text-[#0B0D10] text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <Crown className="w-10 h-10 text-[#FFC62A] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-[#F9FAFB] text-center mb-2">{pkg.name}</h3>
                <div className="text-3xl font-black text-[#FFC62A] text-center mb-6">€{pkg.price}</div>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                      <Check className="w-4 h-4 text-[#22C55E] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  pkg.popular ? "btn-gold" : "btn-outline-gold"
                }`}>
                  Buy Premium
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {/* Items Tab */}
        {activeTab === "items" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SHOP_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-6 card-hover group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="px-2 py-1 text-[10px] bg-[#FFC62A]/10 text-[#FFC62A] rounded-md border border-[#FFC62A]/20">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-[#FFC62A]">
                    <Coins className="w-3.5 h-3.5" />
                    <span className="text-sm font-bold">{item.price}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-[#9CA3AF] mb-4">{item.description}</p>
                <button className="w-full btn-gold text-sm py-2.5">Buy Now</button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
