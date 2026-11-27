import { withDb } from "@/lib/store";
import { getFeed } from "@/lib/discover";
import { ME_ID } from "@/lib/seed";
import { json, handleError } from "@/lib/http";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const profiles = await withDb((db) => getFeed(db, ME_ID));
    return json({ profiles });
  } catch (e) { return handleError(e); }
}
