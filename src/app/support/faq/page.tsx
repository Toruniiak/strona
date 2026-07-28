"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HelpCircle, ChevronRight, ArrowLeft, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const FAQ_CATEGORIES = [
  {
    category: "Getting Started",
    questions: [
      { q: "What is Azonera?", a: "Azonera is a premium Open Tibia Server running on Canary 15.x with a Real Map, mid-rate experience (5x), and a massive community of dedicated players." },
      { q: "How do I download the client?", a: "Visit our Download page and choose from our Official Client, OTClient, or Mobile Client. The Official Client is recommended as it includes auto-updates." },
      { q: "Is it free to play?", a: "Yes! Azonera is completely free to play. We offer optional Premium features and cosmetic items through our Store." },
      { q: "What is the experience rate?", a: "We run on a mid-rate system with 5x experience, 3x skills, and 3x magic level. This provides balanced progression." },
    ],
  },
  {
    category: "Gameplay",
    questions: [
      { q: "What vocations are available?", a: "We have four vocations: Knight (melee tank), Paladin (ranged physical), Sorcerer (fire/energy mage), and Druid (ice/nature mage)." },
      { q: "What is the Forge system?", a: "The Forge allows you to upgrade and enchant your gear with special properties. Collect materials from monsters and bosses to forge powerful items." },
      { q: "How does the Bestiary work?", a: "Hunt monsters to unlock Bestiary entries. Completing entries grants Charms, which provide combat bonuses against specific monster types." },
      { q: "Can I join a guild?", a: "Yes! Visit the Guilds page to see open guilds or create your own. Guild Wars and Castle Wars are available for guild PvP." },
    ],
  },
  {
    category: "Technical",
    questions: [
      { q: "What client version do I need?", a: "We support Canary 15.x protocol. Our Official Client is pre-configured for the correct version." },
      { q: "Can I play on mobile?", a: "Yes! We support mobile clients including OTClient for Android. An iOS version is in development." },
      { q: "I'm having connection issues", a: "First, check our Server Status page. If the server is online, try restarting your client, checking your firewall settings, or contacting support." },
      { q: "How do I report a bug?", a: "Visit our Support > Bug Reports page or post in the #bug-reports channel on our Discord server." },
    ],
  },
  {
    category: "Account & Payment",
    questions: [
      { q: "How do I enable 2FA?", a: "Go to Account > Security in your dashboard. You can enable Two-Factor Authentication using Google Authenticator or Authy." },
      { q: "What payment methods do you accept?", a: "We accept credit/debit cards, PayPal, and cryptocurrency (Bitcoin, Ethereum) for Premium purchases." },
      { q: "Can I get a refund?", a: "Refund requests are handled on a case-by-case basis within 14 days of purchase. Contact support@azonera.pl." },
      { q: "How do I change my password?", a: "Go to Account > Settings > Security to change your password. We recommend using a strong, unique password." },
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
            <Link href="/support" className="hover:text-[#FFC62A] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Support
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#FFC62A]">FAQ</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-4xl font-black text-gradient-gold mb-4 flex items-center justify-center gap-3">
              <HelpCircle className="w-10 h-10" />
              FAQ
            </h1>
            <p className="text-[#9CA3AF]">Frequently asked questions about Azonera.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
        {FAQ_CATEGORIES.map((cat, ci) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.1 }}
          >
            <h2 className="text-xl font-bold text-[#FFC62A] mb-4">{cat.category}</h2>
            <div className="space-y-3">
              {cat.questions.map((item, i) => (
                <details key={i} className="glass rounded-xl group">
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none text-[#F9FAFB] font-medium hover:text-[#FFC62A] transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-[#6B7280] group-open:rotate-180 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-5 text-sm text-[#9CA3AF] leading-relaxed border-t border-[#374151]/20 pt-4">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <Footer />
    </main>
  );
}
