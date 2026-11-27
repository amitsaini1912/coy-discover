"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from "framer-motion";
import MatchModal from "./MatchModal";

const THRESHOLD = 110;

function Card({ profile, onSwipe, isTop, swipeRef }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-14, 14]);
  const likeOpacity = useTransform(x, [20, THRESHOLD], [0, 1]);
  const nopeOpacity = useTransform(x, [-THRESHOLD, -20], [1, 0]);
  const [imgOk, setImgOk] = useState(true);

  const fling = useCallback(async (dir) => {
    await animate(x, dir * 600, { duration: 0.28, ease: "easeIn" });
    onSwipe(dir > 0 ? "like" : "pass");
  }, [x, onSwipe]);

  useEffect(() => { if (isTop) swipeRef.current = fling; }, [isTop, fling, swipeRef]);

  return (
    <motion.div
      className="card"
      style={{ x, rotate, zIndex: isTop ? 2 : 1 }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={(_, info) => {
        const power = info.offset.x + info.velocity.x * 0.2;
        if (power > THRESHOLD) fling(1);
        else if (power < -THRESHOLD) fling(-1);
        else animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
      }}
      initial={{ scale: 0.94, y: 14, opacity: 0 }}
      animate={{ scale: isTop ? 1 : 0.94, y: isTop ? 0 : 14, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    >
      {imgOk ? (
        <img src={profile.photo} alt={profile.name} draggable={false} onError={() => setImgOk(false)} />
      ) : (
        <div className="img-fallback">{profile.name[0]}</div>
      )}
      <motion.div className="stamp like" style={{ opacity: likeOpacity }}>LIKE</motion.div>
      <motion.div className="stamp nope" style={{ opacity: nopeOpacity }}>PASS</motion.div>
      <div className="info">
        <h2>{profile.name}, <span>{profile.age}</span></h2>
        <p className="place">📍 {profile.place}</p>
        <p className="bio">{profile.bio}</p>
        <div className="chips">{profile.interests.map((i) => <span key={i}>{i}</span>)}</div>
      </div>
    </motion.div>
  );
}

export default function Discover({ onMatch, onViewMatches }) {
  const [queue, setQueue] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [match, setMatch] = useState(null);
  const [busy, setBusy] = useState(false);
  const swipeRef = useRef(null);

  const load = useCallback(async () => {
    setError("");
    try {
      const r = await fetch("/api/feed", { cache: "no-store" });
      if (!r.ok) throw new Error();
      setQueue((await r.json()).profiles);
    } catch { setError("Couldn't load profiles. Check your connection."); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const flash = (msg, kind) => { setToast({ msg, kind, id: Date.now() }); setTimeout(() => setToast(null), 1100); };

  const onSwipe = useCallback(async (action) => {
    const current = queue?.[0];
    if (!current) return;
    setQueue((q) => q.slice(1)); // remove card right away, don't wait for api
    flash(action === "like" ? `You liked ${current.name}` : "Passed", action);
    try {
      const r = await fetch("/api/swipe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: current.id, action }),
      });
      const data = await r.json();
      if (r.status === 409) return; // already swiped (double tap etc), ignore
      if (!r.ok) throw new Error(data.error);
      if (data.matched) { setMatch(data.match.profile); onMatch?.(); }
    } catch {
      setQueue((q) => [current, ...q]); // put card back if request failed
      flash("Swipe failed, try again", "error");
    } finally { setBusy(false); }
  }, [queue, onMatch]);

  const press = (dir) => { if (busy || !swipeRef.current || !queue?.length) return; setBusy(true); swipeRef.current(dir); };

  useEffect(() => {
    const h = (e) => { if (match) return; if (e.key === "ArrowRight") press(1); if (e.key === "ArrowLeft") press(-1); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  if (error) return <div className="empty"><p>{error}</p><button className="btn" onClick={load}>Retry</button></div>;
  if (!queue) return <div className="empty"><div className="spinner" /></div>;

  return (
    <div className="discover">
      <div className="deck">
        {queue.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🌙</div>
            <h3>You're all caught up</h3>
            <p>No new profiles right now. Check back later or see your matches.</p>
            <button className="btn" onClick={onViewMatches}>View matches</button>
          </div>
        ) : (
          <AnimatePresence>
            {queue.slice(0, 2).reverse().map((p) => (
              <Card key={p.id} profile={p} isTop={p.id === queue[0].id} onSwipe={onSwipe} swipeRef={swipeRef} />
            ))}
          </AnimatePresence>
        )}
      </div>
      {queue.length > 0 && (
        <div className="actions">
          <button className="round pass" aria-label="Pass" onClick={() => press(-1)}>✕</button>
          <button className="round like" aria-label="Like" onClick={() => press(1)}>♥</button>
        </div>
      )}
      <AnimatePresence>
        {toast && (
          <motion.div key={toast.id} className={`toast ${toast.kind}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {match && <MatchModal profile={match} onClose={() => setMatch(null)} onView={() => { setMatch(null); onViewMatches(); }} />}
      </AnimatePresence>
    </div>
  );
}
