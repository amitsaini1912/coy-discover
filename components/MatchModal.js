"use client";
import { motion } from "framer-motion";
export default function MatchModal({ profile, onClose, onView }) {
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
      <motion.div className="match" initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
        <h1>It's a match!</h1>
        <p>You and {profile.name} like each other.</p>
        <div className="pair">
          <div className="avatar you">You</div>
          <span className="heart">♥</span>
          <img className="avatar" src={profile.photo} alt={profile.name} />
        </div>
        <button className="btn" onClick={onView}>See matches</button>
        <button className="btn ghost" onClick={onClose}>Keep swiping</button>
      </motion.div>
    </motion.div>
  );
}
