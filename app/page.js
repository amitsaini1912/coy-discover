"use client";
import { useState } from "react";
import Discover from "@/components/Discover";
import Matches from "@/components/Matches";

const TABS = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "discover", label: "Discover", icon: "♥" },
  { id: "matches", label: "Matches", icon: "✦" },
];

export default function Page() {
  const [tab, setTab] = useState("discover");
  const [matchesVersion, setMatchesVersion] = useState(0);
  return (
    <div className="app">
      <header className="topbar"><span className="logo">coy</span></header>
      <main className="content">
        {tab === "home" && <div className="blank" aria-label="Home" />}
        {tab === "discover" && <Discover onMatch={() => setMatchesVersion((v) => v + 1)} onViewMatches={() => setTab("matches")} />}
        {tab === "matches" && <Matches key={matchesVersion} onDiscover={() => setTab("discover")} />}
      </main>
      <nav className="tabbar" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? "active" : ""} onClick={() => setTab(t.id)}>
            <span className="ti">{t.icon}</span><span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
