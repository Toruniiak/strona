"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, ChevronRight, AlertTriangle, Shield, Ban, Scale } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SECTIONS = [
  { icon: <FileText className="w-5 h-5" />, title: "Acceptance of Terms", content: "By accessing and using Azonera.pl, you agree to be bound by these Terms of Service." },
  { icon: <Shield className="w-5 h-5" />, title: "Account Responsibility", content: "You are responsible for maintaining the security of your account. Do not share your credentials." },
  { icon: <Ban className="w-5 h-5" />, title: "Prohibited Conduct", content: "Cheating, hacking, exploiting bugs, and harassment of other players are strictly prohibited." },
  { icon: <Scale className="w-5 h-5" />, title: "Fair Play", content: "All players must adhere to fair play principles. Automated gameplay tools are not permitted." },
  { icon: <AlertTriangle className="w-5 h-5" />, title: "Termination", content: "We reserve the right to terminate accounts that violate these terms without prior notice." },
];

export default function TermsPage() {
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
              <span className="text-[#FFC62A]">Terms of Service</span>
            </div>
            <h1 className="text-4xl font-black text-gradient-gold mb-4">Terms of Service</h1>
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
          <h2 className="text-lg font-bold text-[#F9FAFB] mb-3">Contact</h2>
          <p className="text-sm text-[#9CA3AF]">
            Questions about these terms? Contact us at{" "}
            <a href="mailto:legal@azonera.pl" className="text-[#FFC62A] hover:underline">legal@azonera.pl</a>.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
