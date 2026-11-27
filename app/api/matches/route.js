import { withDb } from "@/lib/store";
import { getMatches } from "@/lib/discover";
import { ME_ID } from "@/lib/seed";
import { json, handleError } from "@/lib/http";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const matches = await withDb((db) => getMatches(db, ME_ID));
    return json({ matches });
  } catch (e) { return handleError(e); }
}
