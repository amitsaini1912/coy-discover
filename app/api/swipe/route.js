import { withDb } from "@/lib/store";
import { swipe } from "@/lib/discover";
import { ME_ID } from "@/lib/seed";
import { json, handleError } from "@/lib/http";
export const dynamic = "force-dynamic";
export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const result = await withDb((db) => swipe(db, ME_ID, body.profileId, body.action), { mutate: true });
    return json(result);
  } catch (e) { return handleError(e); }
}
