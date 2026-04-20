import { useMemo } from "react";
import { useDecks } from "../hooks/useDecks";
import { isDue } from "../utils/spacedRepetition";
import Badge from "../components/Badge";

export default function StatsPage() {
  const { decks } = useDecks();

  const allCards = useMemo(
    () => decks.flatMap((d) => d.cards.map((c) => ({ ...c, deckTitle: d.title, deckColor: d.color, deckEmoji: d.emoji }))),
    [decks]
  );

  const totalCards = allCards.length;
  const mastered  = allCards.filter((c) => c.repetitions >= 3).length;
  const learning  = allCards.filter((c) => c.repetitions > 0 && c.repetitions < 3).length;
  const newCards  = allCards.filter((c) => c.repetitions === 0).length;
  const dueNow    = allCards.filter(isDue).length;

  const buckets = [
    { label: "New",      count: newCards, color: "var(--accent2)", pct: totalCards > 0 ? Math.round((newCards  / totalCards) * 100) : 0 },
    { label: "Learning", count: learning, color: "var(--warning)", pct: totalCards > 0 ? Math.round((learning  / totalCards) * 100) : 0 },
    { label: "Mastered", count: mastered, color: "var(--success)", pct: totalCards > 0 ? Math.round((mastered  / totalCards) * 100) : 0 },
  ];

  const metricCards = [
    { label: "Due Now",    value: dueNow,                                                                          icon: "⏰", color: "var(--warning)" },
    { label: "Total Decks", value: decks.length,                                                                   icon: "📚", color: "var(--accent)" },
    { label: "Mastered",   value: mastered,                                                                        icon: "🏆", color: "var(--success)" },
    { label: "Mastery %",  value: totalCards > 0 ? `${Math.round((mastered / totalCards) * 100)}%` : "0%",        icon: "📈", color: "var(--accent2)" },
  ];

  return (
    <div style={{ padding: "32px", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 34 }}>Analytics</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 2 }}>Your learning progress at a glance</p>
      </div>

      {/* Mastery breakdown bar */}
      <div className="glass-card animate-fade-up" style={{ padding: 28, marginBottom: 20, animationDelay: "0.05s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 500 }}>Card Mastery Breakdown</h3>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{totalCards} total cards</span>
        </div>

        <div style={{ display: "flex", height: 20, borderRadius: 99, overflow: "hidden", marginBottom: 16, gap: 2 }}>
          {buckets.map((b) => b.pct > 0 && (
            <div key={b.label} style={{ width: `${b.pct}%`, background: b.color, transition: "width 0.8s ease", borderRadius: 2 }} />
          ))}
        </div>

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {buckets.map((b) => (
            <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: b.color, flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                {b.label}: <strong style={{ color: "var(--text-primary)" }}>{b.count}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Metric cards */}
      <div
        className="animate-fade-up"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 24, animationDelay: "0.1s" }}
      >
        {metricCards.map(({ label, value, icon, color }) => (
          <div key={label} className="glass-card" style={{ padding: "20px" }}>
            <p style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
              {label}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 22, lineHeight: 1 }}>{icon}</span>
              <span style={{ fontSize: 26, fontWeight: 600, color }}>{value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Per-deck breakdown */}
      <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 16 }}>Per Deck</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {decks.map((deck) => {
            const deckMastered = deck.cards.filter((c) => c.repetitions >= 3).length;
            const pct = deck.cards.length > 0 ? Math.round((deckMastered / deck.cards.length) * 100) : 0;
            const due = deck.cards.filter(isDue).length;

            return (
              <div key={deck.id} className="glass-card" style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 26 }}>{deck.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <p style={{ fontWeight: 500, fontSize: 15 }}>{deck.title}</p>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{deckMastered}/{deck.cards.length}</span>
                  </div>
                  <div style={{ background: "var(--bg-tag)", borderRadius: 99, height: 6 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: deck.color, borderRadius: 99, transition: "width 0.8s ease" }} />
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>{pct}%</p>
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
