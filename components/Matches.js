"use client";
import { useEffect, useState } from "react";
export default function Matches({ onDiscover }) {
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch("/api/matches", { cache: "no-store" }).then((r) => r.json()).then((d) => setMatches(d.matches)).catch(() => setError(true));
  }, []);
  if (error) return <div className="empty"><p>Couldn't load matches.</p></div>;
  if (!matches) return <div className="empty"><div className="spinner" /></div>;
  if (!matches.length) return (
    <div className="empty"><div className="empty-icon">💌</div><h3>No matches yet</h3><p>When someone you like likes you back, they'll show up here.</p><button className="btn" onClick={onDiscover}>Start discovering</button></div>
  );
  return (
    <div className="matches">
      <h2>Your matches <span className="count">{matches.length}</span></h2>
      <ul>
        {matches.map(({ profile, matchedAt }) => (
          <li key={profile.id}>
            <img src={profile.photo} alt={profile.name} />
            <div><strong>{profile.name}, {profile.age}</strong><small>{profile.place}</small></div>
            <time>{new Date(matchedAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}
