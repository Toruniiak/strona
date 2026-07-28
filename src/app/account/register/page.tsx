"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  UserPlus,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Shield,
  Check,
  ArrowRight,
  Flame,
  Sparkles,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.username || formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!agreed) {
      newErrors.agreed = "You must agree to the Terms of Service";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/account/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setErrors({ form: data.error || "Registration failed. Please try again." });
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
      setTimeout(() => router.push("/account/dashboard"), 1500);
    } catch {
      setErrors({ form: "Connection error. Please try again." });
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="bg-[#0B0D10] min-h-screen">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-10 max-w-md w-full text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] mx-auto mb-6">
              <Check className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-[#F9FAFB] mb-3">Account Created!</h1>
            <p className="text-[#9CA3AF] mb-6">
              Welcome to Azonera! You&apos;re logged in — taking you to your dashboard...
            </p>
            <Link href="/account/dashboard" className="btn-gold inline-flex items-center gap-2 py-3 px-6">
              Go to Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-[#0B0D10] min-h-screen">
      <Navbar />

      <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
        <div className="w-full max-w-lg">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFC62A] to-[#FF8A00] flex items-center justify-center text-[#0B0D10] mx-auto mb-6">
              <UserPlus className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-gradient-gold mb-2">Create Account</h1>
            <p className="text-[#9CA3AF]">Join thousands of players in the world of Azonera</p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8"
          >
            <div className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="input-premium pl-10"
                    placeholder="Choose a username"
                  />
                </div>
                {errors.username && <p className="text-xs text-[#EF4444] mt-1">{errors.username}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-premium pl-10"
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="input-premium pl-10 pr-10"
                    placeholder="Min. 6 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#9CA3AF]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-[#EF4444] mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Confirm Password</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="input-premium pl-10"
                    placeholder="Repeat your password"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Agree */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#374151] bg-[#1F2937] text-[#FFC62A] focus:ring-[#FFC62A]"
                  />
                  <span className="text-sm text-[#9CA3AF]">
                    I agree to the{" "}
                    <Link href="/terms" className="text-[#FFC62A] hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-[#FFC62A] hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.agreed && <p className="text-xs text-[#EF4444] mt-1">{errors.agreed}</p>}
              </div>

              {errors.form && (
                <p className="text-sm text-[#EF4444] bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-3 py-2">
                  {errors.form}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-gold mt-6 py-3.5 flex items-center justify-center gap-2 text-base disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
              {submitting ? "Creating..." : "Create Account"}
            </button>

            <div className="text-center mt-6">
              <p className="text-sm text-[#6B7280]">
                Already have an account?{" "}
                <Link href="/account/login" className="text-[#FFC62A] hover:underline font-medium">
                  Login here
                </Link>
              </p>
            </div>
          </motion.form>
        </div>
      </div>

      <Footer />
    </main>
  );
}
