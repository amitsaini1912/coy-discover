import { describe, it, expect, beforeEach } from "vitest";
import { getFeed, swipe, getMatches, SwipeError } from "../lib/discover.js";
import { buildSeed } from "../lib/store.js";
import { profiles as seedProfiles, ME_ID } from "../lib/seed.js";

const likerId = seedProfiles.find((p) => p.likedMe).id;
const nonLikerId = seedProfiles.find((p) => !p.likedMe).id;
let db;
beforeEach(() => { db = buildSeed(); });

describe("seed", () => {
  it("has at least 30 profiles and some pre-existing likes", () => {
    expect(db.profiles.length).toBeGreaterThanOrEqual(30);
    expect(db.swipes.filter((s) => s.to === ME_ID && s.action === "like").length).toBeGreaterThan(0);
  });
});

describe("feed", () => {
  it("returns all unswiped profiles", () => expect(getFeed(db, ME_ID)).toHaveLength(30));
  it("never exposes like information", () => {
    for (const p of getFeed(db, ME_ID)) {
      expect(Object.keys(p).sort()).toEqual(["age", "bio", "id", "interests", "name", "photo", "place"]);
    }
  });
  it("excludes swiped profiles (like and pass)", () => {
    swipe(db, ME_ID, likerId, "pass");
    swipe(db, ME_ID, nonLikerId, "like");
    const ids = getFeed(db, ME_ID).map((p) => p.id);
    expect(ids).not.toContain(likerId);
    expect(ids).not.toContain(nonLikerId);
    expect(ids).toHaveLength(28);
  });
});

describe("swipe", () => {
  it("creates a match only on mutual like", () => {
    expect(swipe(db, ME_ID, likerId, "like")).toMatchObject({ matched: true, match: { profile: { id: likerId } } });
    expect(getMatches(db, ME_ID).map((m) => m.profile.id)).toEqual([likerId]);
  });
  it("non-mutual like and pass return identical responses (no leak)", () => {
    expect(swipe(db, ME_ID, nonLikerId, "like")).toEqual({ matched: false });
    expect(swipe(db, ME_ID, likerId, "pass")).toEqual({ matched: false });
    expect(getMatches(db, ME_ID)).toEqual([]);
  });
  it("rejects duplicate swipes", () => {
    swipe(db, ME_ID, nonLikerId, "pass");
    expect(() => swipe(db, ME_ID, nonLikerId, "like")).toThrow(SwipeError);
    try { swipe(db, ME_ID, nonLikerId, "like"); } catch (e) { expect(e.status).toBe(409); }
  });
  it("cannot turn a pass into a match by re-swiping", () => {
    swipe(db, ME_ID, likerId, "pass");
    expect(() => swipe(db, ME_ID, likerId, "like")).toThrow();
    expect(getMatches(db, ME_ID)).toEqual([]);
  });
  it("validates input", () => {
    expect(() => swipe(db, ME_ID, likerId, "superlike")).toThrow(/action/);
    expect(() => swipe(db, ME_ID, "nope", "like")).toThrow(/not found/);
    expect(() => swipe(db, ME_ID, undefined, "like")).toThrow(/required/);
    expect(() => swipe(db, ME_ID, ME_ID, "like")).toThrow(/yourself/);
  });
});

describe("matches", () => {
  it("lists only mutual matches with public fields, newest first", () => {
    const likers = seedProfiles.filter((p) => p.likedMe).slice(0, 2).map((p) => p.id);
    swipe(db, ME_ID, likers[0], "like", new Date("2026-01-01"));
    swipe(db, ME_ID, likers[1], "like", new Date("2026-01-02"));
    swipe(db, ME_ID, nonLikerId, "like");
    const m = getMatches(db, ME_ID);
    expect(m.map((x) => x.profile.id)).toEqual([likers[1], likers[0]]);
    expect(m[0].profile).not.toHaveProperty("likedMe");
  });
});
