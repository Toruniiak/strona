"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus, Loader2 } from "lucide-react";
import { VOCATIONS } from "@/lib/utils";

export default function CreateCharacter() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [vocation, setVocation] = useState<string>(VOCATIONS[0].name);
  const [sex, setSex] = useState("male");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/account/character", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, vocation, sex }),
    });
    const data = await res.json();
    setLoading(false);
    if (!data.ok) {
      setError(data.error || "Failed to create character.");
      return;
    }
    setName("");
    router.refresh();
  }

  return (
    <div className="glass rounded-xl p-6">
      <div className="mb-4 flex items-center gap-2">
        <UserPlus className="w-5 h-5 text-[#22C55E]" />
        <h2 className="text-lg font-bold text-[#F9FAFB]">Create your first character</h2>
      </div>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Character name</label>
          <input
            className="input-premium"
            placeholder="e.g. Draven Stormblade"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Vocation</label>
          <select
            className="input-premium"
            value={vocation}
            onChange={(e) => setVocation(e.target.value)}
          >
            {VOCATIONS.map((v) => (
              <option key={v.name} value={v.name} className="bg-[#111827]">
                {v.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#9CA3AF] mb-2">Sex</label>
          <select className="input-premium" value={sex} onChange={(e) => setSex(e.target.value)}>
            <option value="male" className="bg-[#111827]">Male</option>
            <option value="female" className="bg-[#111827]">Female</option>
          </select>
        </div>

        {error && (
          <p className="sm:col-span-2 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-3 py-2 text-sm text-[#EF4444]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-gold sm:col-span-2 flex items-center justify-center gap-2 py-3 disabled:opacity-60"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          Create character
        </button>
      </form>
    </div>
  );
}
