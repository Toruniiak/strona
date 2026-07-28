"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Shield,
  MessageSquare,
  FileText,
  ExternalLink,
  ChevronRight,
  BookOpen,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SUPPORT_LINKS = [
  {
    icon: <HelpCircle className="w-8 h-8" />,
    title: "FAQ",
    description: "Find answers to the most commonly asked questions about Azonera.",
    href: "/support/faq",
    color: "#3B82F6",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Rules",
    description: "Read our server rules and guidelines for fair play and community conduct.",
    href: "/support/rules",
    color: "#EF4444",
  },
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: "Contact Us",
    description: "Get in touch with our support team for personalized assistance.",
    href: "/support/contact",
    color: "#22C55E",
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Privacy Policy",
    description: "Learn how we handle your data and protect your privacy.",
    href: "/privacy",
    color: "#A855F7",
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "Terms of Service",
    description: "Review the terms and conditions of using Azonera.pl.",
    href: "/terms",
    color: "#FF8A00",
  },
  {
    icon: <AlertTriangle className="w-8 h-8" />,
    title: "Bug Reports",
    description: "Found a bug? Report it here and help us improve the game.",
    href: "/support/bugs",
    color: "#FFC62A",
  },
];

export default function SupportPage() {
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
              <HelpCircle className="w-4 h-4 text-[#FFC62A]" />
              <span className="text-sm text-[#FFC62A]">Help Center</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gradient-gold mb-4">Support</h1>
            <p className="text-[#9CA3AF] max-w-xl mx-auto">
              Need help? Find answers, read rules, or contact our support team.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUPPORT_LINKS.map((link, i) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={link.href}
                className="glass rounded-xl p-8 card-hover group block h-full"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${link.color}15`, color: link.color }}
                >
                  {link.icon}
                </div>
                <h3 className="text-lg font-bold text-[#F9FAFB] mb-2 group-hover:text-[#FFC62A] transition-colors">
                  {link.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed mb-4">
                  {link.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-[#FFC62A] font-medium">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Discord CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 glass rounded-xl p-8 text-center"
        >
          <h2 className="text-xl font-bold text-[#F9FAFB] mb-2">Join our Discord</h2>
          <p className="text-[#9CA3AF] mb-4">
            Get instant help from our community and staff on Discord.
          </p>
          <a
            href="https://discord.gg/azonera"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            Join Discord Server
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
