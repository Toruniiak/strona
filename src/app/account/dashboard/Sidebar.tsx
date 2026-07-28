"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  User,
  Shield,
  Swords,
  Crown,
  Settings,
  LogOut,
  Target,
  Zap,
  Bell,
  CreditCard,
  Users,
  Award,
  Gem,
  Package,
  Mail,
  Home,
  Lock,
  Loader2,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", href: "/account/dashboard" },
  { icon: <User className="w-5 h-5" />, label: "Characters", href: "/account/characters" },
  { icon: <Swords className="w-5 h-5" />, label: "Equipment", href: "/account/equipment" },
  { icon: <Package className="w-5 h-5" />, label: "Inventory", href: "/account/inventory" },
  { icon: <Home className="w-5 h-5" />, label: "Houses", href: "/account/houses" },
  { icon: <Mail className="w-5 h-5" />, label: "Inbox", href: "/account/inbox" },
  { icon: <Shield className="w-5 h-5" />, label: "Guild", href: "/account/guild" },
  { icon: <Users className="w-5 h-5" />, label: "Friends", href: "/account/friends" },
  { icon: <Award className="w-5 h-5" />, label: "Achievements", href: "/account/achievements" },
  { icon: <Target className="w-5 h-5" />, label: "Bestiary", href: "/account/bestiary" },
  { icon: <Gem className="w-5 h-5" />, label: "Forge", href: "/account/forge" },
  { icon: <Zap className="w-5 h-5" />, label: "Imbuements", href: "/account/imbuements" },
  { icon: <CreditCard className="w-5 h-5" />, label: "Store", href: "/account/store" },
  { icon: <Crown className="w-5 h-5" />, label: "Premium", href: "/account/premium" },
  { icon: <Lock className="w-5 h-5" />, label: "Security", href: "/account/security" },
  { icon: <Bell className="w-5 h-5" />, label: "Notifications", href: "/account/notifications" },
  { icon: <Settings className="w-5 h-5" />, label: "Settings", href: "/account/settings" },
];

export default function Sidebar({ name, level, vocation }: { name: string; level: number; vocation: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/account/logout", { method: "POST" });
    router.push("/account/login");
    router.refresh();
  };

  return (
    <div className="glass rounded-xl p-4 sticky top-24">
      {/* User Info */}
      <div className="text-center mb-6 pb-6 border-b border-[#374151]/30">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFC62A] to-[#FF8A00] flex items-center justify-center text-[#0B0D10] font-black text-xl mx-auto mb-3">
          {name.slice(0, 2).toUpperCase()}
        </div>
        <h3 className="font-bold text-[#F9FAFB]">{name}</h3>
        <p className="text-xs text-[#FFC62A]">
          {level ? `Lv. ${level} ${vocation}` : "No character yet"}
        </p>
      </div>

      {/* Nav */}
      <nav className="space-y-1">
        {SIDEBAR_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              pathname === item.href
                ? "bg-[#FFC62A]/10 text-[#FFC62A]"
                : "text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/5"
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
        <div className="pt-2 mt-2 border-t border-[#374151]/30">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#EF4444] hover:bg-[#EF4444]/10 transition-all disabled:opacity-60"
          >
            {loggingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogOut className="w-5 h-5" />}
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
}
