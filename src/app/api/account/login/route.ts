import { db } from "@/db";
import { accounts } from "@/db/schema";
import { verifyPassword, createSession } from "@/lib/auth";
import { eq, or } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return Response.json({ ok: false, error: "Email and password are required." }, { status: 400 });
    }
    const [acc] = await db
      .select()
      .from(accounts)
      .where(or(eq(accounts.email, email), eq(accounts.name, email)))
      .limit(1);
    if (!acc || !verifyPassword(password, acc.passwordHash)) {
      return Response.json({ ok: false, error: "Invalid email or password." }, { status: 401 });
    }
    await createSession(acc.id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
