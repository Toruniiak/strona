"use client";

import Link from "next/link";
import {
  Flame,
  Sword,
  Shield,
  Map,
  Users,
  Newspaper,
  BookOpen,
  Trophy,
  ShoppingCart,
  HelpCircle,
  Heart,
  ExternalLink,
  MessageSquare,
  Globe,
} from "lucide-react";

const FOOTER_LINKS = {
  game: {
    title: "Game",
    icon: <Sword className="w-5 h-5" />,
    links: [
      { label: "Download", href: "/download" },
      { label: "Create Account", href: "/account/register" },
      { label: "World Map", href: "/wiki/map" },
      { label: "Highscores", href: "/highscores" },
      { label: "Server Status", href: "/status" },
    ],
  },
  wiki: {
    title: "Wiki",
    icon: <BookOpen className="w-5 h-5" />,
    links: [
      { label: "Bosses", href: "/wiki/bosses" },
      { label: "Monsters", href: "/wiki/monsters" },
      { label: "Items", href: "/wiki/items" },
      { label: "NPCs", href: "/wiki/npcs" },
      { label: "Quests", href: "/wiki/quests" },
      { label: "Bestiary", href: "/wiki/bestiary" },
      { label: "Forge", href: "/wiki/forge" },
    ],
  },
  community: {
    title: "Community",
    icon: <Users className="w-5 h-5" />,
    links: [
      { label: "News", href: "/news" },
      { label: "Events", href: "/news/events" },
      { label: "Guilds", href: "/guilds" },
      { label: "Premium Shop", href: "/store" },
      { label: "Forum", href: "/forum" },
    ],
  },
  support: {
    title: "Support",
    icon: <HelpCircle className="w-5 h-5" />,
    links: [
      { label: "FAQ", href: "/support/faq" },
      { label: "Rules", href: "/support/rules" },
      { label: "Contact Us", href: "/support/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0B0D10] border-t border-[#374151]/30">
      {/* Decorative Gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC62A]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FFC62A] to-[#FF8A00] flex items-center justify-center font-black text-[#0B0D10] text-lg">
                A
              </div>
              <div>
                <span className="text-xl font-black text-gradient-gold">AZONERA</span>
                <span className="block text-[10px] text-[#9CA3AF] tracking-[0.2em] uppercase">
                  Open Tibia Server
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
              Experience the next generation of Open Tibia. Real Map, Canary 15.x, Mid Rate with premium features.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://discord.gg/azonera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#5865F2] hover:bg-[#5865F2] hover:text-white transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
              <a
                href="https://facebook.com/azonera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/azonera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#FF0000] hover:bg-[#FF0000] hover:text-white transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com/@azonera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1F2937] flex items-center justify-center text-[#FFC62A] hover:bg-[#FFC62A] hover:text-[#0B0D10] transition-all"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([key, section]) => (
            <div key={key}>
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#FFC62A] mb-4 uppercase tracking-wider">
                {section.icon}
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#9CA3AF] hover:text-[#FFC62A] transition-colors flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#FFC62A] transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Server Info Bar */}
        <div className="glass rounded-xl p-4 mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Players Online</div>
              <div className="text-lg font-bold text-[#FFC62A]">127</div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Total Characters</div>
              <div className="text-lg font-bold text-[#FFC62A]">12,458</div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Active Guilds</div>
              <div className="text-lg font-bold text-[#FFC62A]">89</div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Server Uptime</div>
              <div className="text-lg font-bold text-[#22C55E]">99.8%</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#374151]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280] text-center sm:text-left">
            © 2024 Azonera.pl. All rights reserved. Not affiliated with CipSoft GmbH.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <Link href="/privacy" className="hover:text-[#FFC62A] transition-colors">
              Privacy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-[#FFC62A] transition-colors">
              Terms
            </Link>
            <span>•</span>
            <Link href="/sitemap.xml" className="hover:text-[#FFC62A] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
