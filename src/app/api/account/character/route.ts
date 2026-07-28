import { db } from "@/db";
import { characters } from "@/db/schema";
import { getCurrentAccount } from "@/lib/auth";
import { VOCATIONS } from "@/lib/utils";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const account = await getCurrentAccount();
    if (!account) {
      return Response.json({ ok: false, error: "Not logged in." }, { status: 401 });
    }

    const { name, vocation, sex } = await req.json();
    if (!/^[a-zA-Z ]{3,29}$/.test(name || "")) {
      return Response.json(
        { ok: false, error: "Character name must be 3-29 letters (no digits)." },
        { status: 400 }
      );
    }
    const validVocation = VOCATIONS.some((v) => v.name === vocation);
    if (!validVocation) {
      return Response.json({ ok: false, error: "Invalid vocation." }, { status: 400 });
    }

    const existing = await db
      .select({ id: characters.id })
      .from(characters)
      .where(eq(characters.name, name))
      .limit(1);
    if (existing.length) {
      return Response.json({ ok: false, error: "A character with this name already exists." }, { status: 409 });
    }

    await db.insert(characters).values({
      accountId: account.id,
      name,
      vocation: vocation.toLowerCase(),
      sex: sex === "female" ? "female" : "male",
    });

    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
