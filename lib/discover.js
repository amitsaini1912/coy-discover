// feed / swipe / match logic. no file access here so it's easy to test
//
// db looks like:
// {
//   profiles: [{ id, name, age, place, bio, interests, photo }],
//   swipes:   [{ from, to, action: "like" | "pass", at }],
//   matches:  [{ users: [a, b], at }]
// }

export const PUBLIC_FIELDS = ["id", "name", "age", "place", "bio", "interests", "photo"];

export class SwipeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// only send these fields to the client
export function toPublic(profile) {
  const out = {};
  for (const k of PUBLIC_FIELDS) out[k] = profile[k];
  return out;
}

function hasSwiped(db, from, to) {
  return db.swipes.some((s) => s.from === from && s.to === to);
}

function liked(db, from, to) {
  return db.swipes.some((s) => s.from === from && s.to === to && s.action === "like");
}

export function getFeed(db, userId) {
  const swiped = new Set(db.swipes.filter((s) => s.from === userId).map((s) => s.to));
  return db.profiles.filter((p) => p.id !== userId && !swiped.has(p.id)).map(toPublic);
}

// note: a pass and a one-sided like both return { matched: false }
// otherwise the response would tell you who liked you
export function swipe(db, userId, targetId, action, now = new Date()) {
  if (action !== "like" && action !== "pass") throw new SwipeError(400, "action must be 'like' or 'pass'");
  if (!targetId || typeof targetId !== "string") throw new SwipeError(400, "profileId is required");
  if (targetId === userId) throw new SwipeError(400, "cannot swipe on yourself");
  const target = db.profiles.find((p) => p.id === targetId);
  if (!target) throw new SwipeError(404, "profile not found");
  if (hasSwiped(db, userId, targetId)) throw new SwipeError(409, "already swiped on this profile");

  const at = now.toISOString();
  db.swipes.push({ from: userId, to: targetId, action, at });

  if (action === "like" && liked(db, targetId, userId)) {
    const match = { users: [userId, targetId], at };
    db.matches.push(match);
    return { matched: true, match: { profile: toPublic(target), matchedAt: at } };
  }
  return { matched: false };
}

export function getMatches(db, userId) {
  return db.matches
    .filter((m) => m.users.includes(userId))
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((m) => {
      const otherId = m.users.find((u) => u !== userId);
      const p = db.profiles.find((x) => x.id === otherId);
      return p ? { profile: toPublic(p), matchedAt: m.at } : null;
    })
    .filter(Boolean);
}
