// simple json file db. writes go to a tmp file first then rename,
// so a crash mid-write doesn't corrupt db.json
import fs from "fs/promises";
import path from "path";
import { profiles, ME_ID } from "./seed.js";

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

export function buildSeed() {
  const now = new Date().toISOString();
  return {
    profiles: profiles.map(({ likedMe, ...p }) => p),
    // people who already liked me are stored as normal swipes (from them -> me)
    swipes: profiles.filter((p) => p.likedMe).map((p) => ({ from: p.id, to: ME_ID, action: "like", at: now })),
    matches: [],
  };
}

async function read() {
  try {
    return JSON.parse(await fs.readFile(DB_FILE, "utf8"));
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
    const db = buildSeed();
    await write(db);
    return db;
  }
}

async function write(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, DB_FILE);
}

let chain = Promise.resolve();
// queue all db access so two swipes at the same time can't overwrite each other
export function withDb(fn, { mutate = false } = {}) {
  const run = chain.then(async () => {
    const db = await read();
    const result = await fn(db);
    if (mutate) await write(db);
    return result;
  });
  chain = run.catch(() => {});
  return run;
}

export async function resetDb() {
  return withDb(async (db) => {
    Object.assign(db, buildSeed());
  }, { mutate: true });
}
