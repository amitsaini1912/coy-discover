import { NextResponse } from "next/server";
import { SwipeError } from "./discover.js";
export const json = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
export function handleError(e) {
  if (e instanceof SwipeError) return json({ error: e.message }, e.status);
  console.error(e);
  return json({ error: "internal error" }, 500);
}
