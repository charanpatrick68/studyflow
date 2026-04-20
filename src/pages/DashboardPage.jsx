import { useMemo } from "react";
import { useAuth } from "../hooks/useAuth";
import { useDecks } from "../hooks/useDecks";
import { isDue } from "../utils/spacedRepetition";
import Btn from "../components/Btn";
import Badge from "../components/Badge";
import ProgressRing from "../components/ProgressRing";

export default function DashboardPage({ setPage }) {
  const { user } = useAuth();
  const { decks } = useDecks();

  const stats = useMemo(() => {
    const totalCards = decks.reduce((s, d) => s + d.cards.length, 0);
    const dueCards = decks.reduce((s, d) => s + d.cards.filter(isDue).length, 0);
    const mastered = decks.reduce((s, d) => s + d.cards.filter((c) => c.repetitions >= 3).length, 0);
    const masteredPct = totalCards > 0 ? Math.round((mastered / totalCards) * 100) : 0;
    return { totalCards, dueCards, mastered, masteredPct };
  }, [decks]);

  const statCards = [
    { label: "Total Cards", value: stats.totalCards, icon: "🗂️", color: "var(--accent)" },
    { label: "Due Today",   value: stats.dueCards,   icon: "⏰", color: "var(--warning)" },
    { label: "Mastered",    value: stats.mastered,   icon: "🏆", color: "var(--success)" },
    { label: "Decks",       value: decks.length,     icon: "📚", color: "var(--accent2)" },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div style={{ padding: "32px", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{greeting} 👋</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 34, color: "var(--text-primary)", marginTop: 2 }}>
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
      </div>

      {/* Due-cards banner */}
      {stats.dueCards > 0 && (
        <div
          className="animate-fade-up glass-card"
          style={{
            marginBottom: 28, padding: "24px 28px", animationDelay: "0.05s",
            background: "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)",
            border: "none", display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 16, flexWrap: "wrap",
          }}
        >
          <div>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
              READY TO REVIEW
            </p>
            <p style={{ color: "#fff", fontSize: 22, fontWeight: 600 }}>
              {stats.dueCards} card{stats.dueCards !== 1 ? "s" : ""} waiting for you
            </p>
          </div>
          <Btn
            onClick={() => setPage("study")}
            style={{
              background: "rgba(255,255,255,0.2)", color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(4px)", flexShrink: 0,
            }}
          >
            Start Session →
          </Btn>
        </div>
      )}

      {/* Stat cards */}
      <div
        className="animate-fade-up"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32, animationDelay: "0.1s" }}
      >
        {statCards.map(({ label, value, icon, color }) => (
          <div key={label} className="glass-card" style={{ padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
                  {label}
                </p>
                <p style={{ fontSize: 30, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1 }}>
                  {value}
                </p>
              </div>
              <span style={{ fontSize: 24 }}>{icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mastery ring */}
      <div className="animate-fade-up" style={{ animationDelay: "0.15s", marginBottom: 32 }}>
        <div className="glass-card" style={{ padding: "24px 28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 500 }}>Overall Mastery</h3>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
                {stats.mastered} of {stats.totalCards} cards mastered
              </p>
            </div>
            <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <ProgressRing pct={stats.masteredPct} size={64} stroke={6} />
              <span style={{ position: "absolute", fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>
                {stats.masteredPct}%
              </span>
            </div>
          </div>
          <div style={{ background: "var(--bg-tag)", borderRadius: 99, height: 8, overflow: "hidden" }}>
            <div style={{ width: `${stats.masteredPct}%`, height: "100%", background: "linear-gradient(90deg, var(--accent), var(--accent2))", borderRadius: 99, transition: "width 0.8s ease" }} />
          </div>
        </div>
      </div>

      {/* Recent decks */}
      <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>Your Decks</h2>
          <Btn variant="ghost" size="sm" onClick={() => setPage("decks")}>View all →</Btn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
          {decks.slice(0, 3).map((deck) => {
            const due = deck.cards.filter(isDue).length;
            const pct = deck.cards.length > 0
              ? Math.round((deck.cards.filter((c) => c.repetitions >= 3).length / deck.cards.length) * 100)
              : 0;
            return (
              <div key={deck.id} className="glass-card" style={{ padding: 20, cursor: "pointer" }} onClick={() => setPage("decks")}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{deck.emoji}</div>
                <p style={{ fontWeight: 500, fontSize: 15, marginBottom: 4, color: "var(--text-primary)" }}>{deck.title}</p>
                <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>{deck.cards.length} cards</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ flex: 1, background: "var(--bg-tag)", borderRadius: 99, height: 4, marginRight: 10 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: deck.color, borderRadius: 99 }} />
                  </div>
                  {due > 0 && <Badge color="warning">{due} due</Badge>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
