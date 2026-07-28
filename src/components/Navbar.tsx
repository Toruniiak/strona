"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Download,
  User,
  Shield,
  Swords,
  ChevronDown,
  ExternalLink,
  Globe,
  Map,
  Skull,
  Crown,
  Newspaper,
  BookOpen,
  Trophy,
  Users,
  ShoppingCart,
  HelpCircle,
  MessageSquare,
  Flame,
  SkullIcon,
  ScrollText,
  CalendarDays,
  MapPin,
  SwordsIcon,
  Target,
  Award,
  BarChart3,
  Clock,
  Gamepad2,
  Heart,
  Zap,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: { label: string; href: string; icon?: React.ReactNode }[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: <Flame className="w-4 h-4" />,
  },
  {
    label: "News",
    href: "/news",
    icon: <Newspaper className="w-4 h-4" />,
    children: [
      { label: "Latest News", href: "/news", icon: <Newspaper className="w-4 h-4" /> },
      { label: "Events", href: "/news/events", icon: <CalendarDays className="w-4 h-4" /> },
      { label: "Patch Notes", href: "/news/updates", icon: <ScrollText className="w-4 h-4" /> },
      { label: "News Archive", href: "/news/archive", icon: <BookOpen className="w-4 h-4" /> },
    ],
  },
  {
    label: "Wiki",
    href: "/wiki",
    icon: <BookOpen className="w-4 h-4" />,
    children: [
      { label: "World Map", href: "/wiki/map", icon: <Map className="w-4 h-4" /> },
      { label: "Bosses", href: "/wiki/bosses", icon: <SkullIcon className="w-4 h-4" /> },
      { label: "Monsters", href: "/wiki/monsters", icon: <Target className="w-4 h-4" /> },
      { label: "Items", href: "/wiki/items", icon: <Swords className="w-4 h-4" /> },
      { label: "NPCs", href: "/wiki/npcs", icon: <Users className="w-4 h-4" /> },
      { label: "Quests", href: "/wiki/quests", icon: <ScrollText className="w-4 h-4" /> },
      { label: "Bestiary", href: "/wiki/bestiary", icon: <Skull className="w-4 h-4" /> },
      { label: "Forge", href: "/wiki/forge", icon: <Flame className="w-4 h-4" /> },
      { label: "Imbuements", href: "/wiki/imbuements", icon: <Zap className="w-4 h-4" /> },
    ],
  },
  {
    label: "Community",
    href: "/community",
    icon: <Users className="w-4 h-4" />,
    children: [
      { label: "Highscores", href: "/highscores", icon: <Trophy className="w-4 h-4" /> },
      { label: "Guilds", href: "/guilds", icon: <Shield className="w-4 h-4" /> },
      { label: "Kill Statistics", href: "/statistics/kills", icon: <Skull className="w-4 h-4" /> },
      { label: "Death Statistics", href: "/statistics/deaths", icon: <Heart className="w-4 h-4" /> },
      { label: "Server Statistics", href: "/statistics", icon: <BarChart3 className="w-4 h-4" /> },
      { label: "Live Status", href: "/status", icon: <Gamepad2 className="w-4 h-4" /> },
    ],
  },
  {
    label: "Store",
    href: "/store",
    icon: <ShoppingCart className="w-4 h-4" />,
  },
  {
    label: "Support",
    href: "/support",
    icon: <HelpCircle className="w-4 h-4" />,
    children: [
      { label: "FAQ", href: "/support/faq", icon: <HelpCircle className="w-4 h-4" /> },
      { label: "Rules", href: "/support/rules", icon: <Shield className="w-4 h-4" /> },
      { label: "Contact", href: "/support/contact", icon: <MessageSquare className="w-4 h-4" /> },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [onlinePlayers, setOnlinePlayers] = useState(127);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlinePlayers((prev) => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0B0D10]/95 backdrop-blur-xl border-b border-[#FFC62A]/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      {/* Top Bar */}
      <div className="bg-[#111827]/80 border-b border-[#374151]/50 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4 text-[#9CA3AF]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[#22C55E] font-medium">Server Online</span>
            </span>
            <span className="text-[#6B7280]">|</span>
            <span>
              Players: <span className="text-[#FFC62A] font-semibold">{onlinePlayers}</span>
            </span>
            <span className="text-[#6B7280]">|</span>
            <span>
              Uptime: <span className="text-[#FFC62A] font-semibold">99.8%</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="https://discord.gg/azonera"
              target="_blank"
              className="text-[#9CA3AF] hover:text-[#5865F2] transition-colors flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Discord
            </Link>
            <span className="text-[#374151]">|</span>
            <Link
              href="https://facebook.com/azonera"
              target="_blank"
              className="text-[#9CA3AF] hover:text-[#1877F2] transition-colors"
            >
              Facebook
            </Link>
            <span className="text-[#374151]">|</span>
            <Link
              href="https://youtube.com/azonera"
              target="_blank"
              className="text-[#9CA3AF] hover:text-[#FF0000] transition-colors"
            >
              YouTube
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FFC62A] to-[#FF8A00] flex items-center justify-center font-black text-[#0B0D10] text-lg transition-transform group-hover:scale-110">
                A
              </div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#FFC62A] to-[#FF8A00] blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-black text-gradient-gold tracking-tight">
                AZONERA
              </span>
              <span className="block text-[10px] text-[#9CA3AF] tracking-[0.2em] uppercase -mt-0.5">
                Open Tibia Server
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href || "#"}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all",
                    "text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/5"
                  )}
                >
                  {item.icon}
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform",
                        activeDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 py-2 bg-[#111827]/98 backdrop-blur-xl border border-[#374151]/50 rounded-xl shadow-2xl shadow-black/40 animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/5 transition-all group"
                      >
                        <span className="text-[#6B7280] group-hover:text-[#FFC62A] transition-colors">
                          {child.icon}
                        </span>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/download"
              className="hidden sm:flex items-center gap-2 btn-gold text-sm py-2 px-4"
            >
              <Download className="w-4 h-4" />
              Download
            </Link>
            <Link
              href="/account/login"
              className="hidden sm:flex items-center gap-2 btn-outline-gold text-sm py-2 px-4"
            >
              <User className="w-4 h-4" />
              Login
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-[#9CA3AF] hover:text-[#FFC62A] transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0B0D10]/98 backdrop-blur-xl border-t border-[#374151]/30 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href || "#"}
                  className="flex items-center gap-3 px-4 py-3 text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/5 rounded-lg transition-all"
                  onClick={() => !item.children && setIsOpen(false)}
                >
                  {item.icon}
                  {item.label}
                  {item.children && (
                    <ChevronDown className="w-4 h-4 ml-auto" />
                  )}
                </Link>
                {item.children && (
                  <div className="ml-6 border-l border-[#374151]/30">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#6B7280] hover:text-[#FFC62A] transition-all"
                        onClick={() => setIsOpen(false)}
                      >
                        {child.icon}
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-[#374151]/30 flex flex-col gap-2">
              <Link
                href="/download"
                className="flex items-center justify-center gap-2 btn-gold text-sm py-3"
                onClick={() => setIsOpen(false)}
              >
                <Download className="w-4 h-4" />
                Download Client
              </Link>
              <Link
                href="/account/register"
                className="flex items-center justify-center gap-2 btn-outline-gold text-sm py-3"
                onClick={() => setIsOpen(false)}
              >
                <User className="w-4 h-4" />
                Create Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
