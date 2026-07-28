import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Crown,
  Coins,
  Shield,
  Eye,
  Trophy,
  Heart,
  Flame,
  Map,
  Zap,
  CreditCard,
  Download,
  Mail as MailIcon,
  Calendar,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Sidebar from "./Sidebar";
import CreateCharacter from "./CreateCharacter";
import { getCurrentAccount } from "@/lib/auth";
import { db } from "@/db";
import { characters } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const account = await getCurrentAccount();
  if (!account) redirect("/account/login");

  const chars = await db
    .select()
    .from(characters)
    .where(eq(characters.accountId, account.id))
    .orderBy(desc(characters.level));
  const primary = chars[0];

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <Sidebar name={account.name} level={primary?.level ?? 0} vocation={primary?.vocation ?? ""} />
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div>
                {/* Character Overview */}
                <div className="glass rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h1 className="text-2xl font-black text-[#F9FAFB] mb-1">
                        Welcome back, {account.name}!
                      </h1>
                      <p className="text-sm text-[#9CA3AF]">{account.email}</p>
                    </div>
                    <Link
                      href="/account/characters"
                      className="btn-outline-gold text-sm py-2 px-4 flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" /> View Characters
                    </Link>
                  </div>

                  {/* Account Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="neumorphism rounded-xl p-4">
                      <div className="text-xs text-[#6B7280] mb-1">Premium</div>
                      <div className="text-2xl font-black text-[#FFC62A]">{account.premiumDays} days</div>
                    </div>
                    <div className="neumorphism rounded-xl p-4">
                      <div className="text-xs text-[#6B7280] mb-1">Tibia Coins</div>
                      <div className="text-lg font-bold text-[#22C55E]">{account.coins}</div>
                    </div>
                    <div className="neumorphism rounded-xl p-4">
                      <div className="text-xs text-[#6B7280] mb-1">Characters</div>
                      <div className="text-lg font-bold text-[#3B82F6]">{chars.length}</div>
                    </div>
                    <div className="neumorphism rounded-xl p-4">
                      <div className="text-xs text-[#6B7280] mb-1">Role</div>
                      <div className="text-lg font-bold text-[#A855F7]">
                        {account.role === "admin" ? "Administrator" : "Player"}
                      </div>
                    </div>
                  </div>

                  {/* Primary character */}
                  {primary ? (
                    <div className="rounded-lg border border-[#374151]/30 bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-[#F9FAFB]">{primary.name}</span>
                        <span className="text-xs text-[#9CA3AF]">
                          {primary.vocation} • {primary.town}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                          <div className="flex items-center justify-center gap-1 text-xs text-[#EF4444]">
                            <Heart className="w-3 h-3" /> Health
                          </div>
                          <div className="text-sm font-bold text-[#F9FAFB]">{primary.health}</div>
                        </div>
                        <div>
                          <div className="flex items-center justify-center gap-1 text-xs text-[#3B82F6]">
                            <Zap className="w-3 h-3" /> Mana
                          </div>
                          <div className="text-sm font-bold text-[#F9FAFB]">{primary.mana}</div>
                        </div>
                        <div>
                          <div className="flex items-center justify-center gap-1 text-xs text-[#FFC62A]">
                            <Flame className="w-3 h-3" /> Level {primary.level}
                          </div>
                          <div className="text-sm font-bold text-[#F9FAFB]">
                            {primary.experience.toLocaleString()} exp
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="rounded-lg border border-white/5 bg-white/[0.02] p-6 text-center text-sm text-[#9CA3AF]">
                      You don&apos;t have a character yet. Create your first one below!
                    </p>
                  )}
                </div>

                {!primary && (
                  <div className="mb-6">
                    <CreateCharacter />
                  </div>
                )}

                {/* Quick Actions & Account Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Quick Actions */}
                  <div className="glass rounded-xl p-6">
                    <h2 className="text-lg font-bold text-[#F9FAFB] mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-[#FFC62A]" />
                      Quick Actions
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: <Download className="w-4 h-4" />, label: "Download", href: "/download" },
                        { icon: <Trophy className="w-4 h-4" />, label: "Highscores", href: "/highscores" },
                        { icon: <Map className="w-4 h-4" />, label: "World Map", href: "/wiki/map" },
                        { icon: <CreditCard className="w-4 h-4" />, label: "Store", href: "/store" },
                      ].map((action) => (
                        <Link
                          key={action.label}
                          href={action.href}
                          className="flex items-center gap-2 p-3 bg-[#1F2937] rounded-lg text-sm text-[#9CA3AF] hover:text-[#FFC62A] hover:bg-[#FFC62A]/5 transition-all"
                        >
                          {action.icon}
                          {action.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Account Info */}
                  <div className="glass rounded-xl p-6">
                    <h2 className="text-lg font-bold text-[#F9FAFB] mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-[#FFC62A]" />
                      Account Info
                    </h2>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#3B82F6]/10 text-[#3B82F6]">
                          <MailIcon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F9FAFB]">{account.email}</p>
                          <p className="text-xs text-[#6B7280]">Login email</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#22C55E]/10 text-[#22C55E]">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F9FAFB]">
                            {new Date(account.createdAt).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-[#6B7280]">Member since</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#FFC62A]/10 text-[#FFC62A]">
                          <Crown className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F9FAFB]">
                            {account.premiumDays > 0 ? `${account.premiumDays} days remaining` : "No active premium"}
                          </p>
                          <p className="text-xs text-[#6B7280]">Premium status</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
