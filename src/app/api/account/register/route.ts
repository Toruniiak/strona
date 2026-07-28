import { db } from "@/db";
import { accounts } from "@/db/schema";
import { hashPassword, createSession } from "@/lib/auth";
import { eq, or } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
      return Response.json({ ok: false, error: "All fields are required." }, { status: 400 });
    }
    if (String(username).length < 3 || String(username).length > 32) {
      return Response.json(
        { ok: false, error: "Username must be at least 3 characters" },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { ok: false, error: "Please enter a valid email address" },
        { status: 400 }
      );
    }
    if (String(password).length < 6) {
      return Response.json(
        { ok: false, error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: accounts.id })
      .from(accounts)
      .where(or(eq(accounts.name, username), eq(accounts.email, email)))
      .limit(1);
    if (existing.length) {
      return Response.json(
        { ok: false, error: "An account with this name or email already exists." },
        { status: 409 }
      );
    }

    const [acc] = await db
      .insert(accounts)
      .values({
        name: username,
        email,
        passwordHash: hashPassword(password),
        premiumDays: 7,
        coins: 50,
      })
      .returning({ id: accounts.id });

    await createSession(acc.id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
