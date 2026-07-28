"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, ChevronRight, Lock, Eye, Database, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SECTIONS = [
  { icon: <Database className="w-5 h-5" />, title: "Information We Collect", content: "We collect information you provide directly, including your email address, username, and gameplay data." },
  { icon: <Eye className="w-5 h-5" />, title: "How We Use Your Information", content: "We use your information to provide services, improve gameplay, communicate updates, and ensure fair play." },
  { icon: <Lock className="w-5 h-5" />, title: "Data Security", content: "We implement industry-standard security measures to protect your personal information." },
  { icon: <UserCheck className="w-5 h-5" />, title: "Your Rights", content: "You have the right to access, modify, or delete your personal data at any time." },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6 justify-center">
              <Link href="/" className="hover:text-[#FFC62A] transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#FFC62A]">Privacy Policy</span>
            </div>
            <h1 className="text-4xl font-black text-gradient-gold mb-4">Privacy Policy</h1>
            <p className="text-[#9CA3AF] mb-8">Last updated: December 2024</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 space-y-6">
        {SECTIONS.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#FFC62A]/10 flex items-center justify-center text-[#FFC62A]">
                {section.icon}
              </div>
              <h2 className="text-lg font-bold text-[#F9FAFB]">{section.title}</h2>
            </div>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">{section.content}</p>
          </motion.div>
        ))}

        <div className="glass rounded-xl p-6">
          <h2 className="text-lg font-bold text-[#F9FAFB] mb-3">Contact Us</h2>
          <p className="text-sm text-[#9CA3AF]">
            If you have any questions about this Privacy Policy, please contact us at{" "}
            <a href="mailto:privacy@azonera.pl" className="text-[#FFC62A] hover:underline">privacy@azonera.pl</a>.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
