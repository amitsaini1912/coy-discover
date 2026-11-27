import { resetDb } from "@/lib/store";
import { json, handleError } from "@/lib/http";
export const dynamic = "force-dynamic";
// for demo: reset everything back to seed data
export async function POST() {
  try { await resetDb(); return json({ ok: true }); } catch (e) { return handleError(e); }
}
