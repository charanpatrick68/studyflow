import { useState, useMemo } from "react";
import { useDecks } from "../hooks/useDecks";
import { isDue, getNextReview } from "../utils/spacedRepetition";
import Btn from "../components/Btn";
import Badge from "../components/Badge";

function DeckPicker({ dueDecks, onStart }) {
  return (
    <div style={{ padding: "32px", maxWidth: 700, margin: "0 auto" }}>
      <div className="animate-fade-up" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 34 }}>Study Now</h1>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 2 }}>
          Pick a deck to start your review session
        </p>
      </div>

      {dueDecks.length === 0 ? (
        <div className="glass-card animate-fade-up" style={{ padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, marginBottom: 8 }}>All caught up!</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            No cards are due right now. Check back later or add new cards.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {dueDecks.map((deck, i) => {
            const due = deck.cards.filter(isDue).length;
            return (
              <div
                key={deck.id}
                className="glass-card animate-fade-up"
                style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", animationDelay: `${i * 0.07}s` }}
                onClick={() => onStart(deck.id)}
              >
                <div style={{ width: 48, height: 48, borderRadius: "var(--radius-sm)", background: deck.color + "25", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                  {deck.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500, fontSize: 16 }}>{deck.title}</p>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
                    {due} card{due !== 1 ? "s" : ""} due
                  </p>
                </div>
                <Btn variant="primary" size="sm">Study →</Btn>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SessionSummary({ stats, onBack }) {
  const total = stats.again + stats.good + stats.easy;
  const pct = total > 0 ? Math.round(((stats.good + stats.easy) / total) * 100) : 0;

  return (
    <div style={{ padding: "32px", maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
      <div className="glass-card animate-scale-in" style={{ padding: 40, textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>
          {pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, marginBottom: 6 }}>Session Complete!</h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 24 }}>You reviewed {total} cards</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
          <div style={{ background: "var(--danger-soft)", borderRadius: "var(--radius-sm)", padding: "14px 0" }}>
            <p style={{ fontSize: 24, fontWeight: 600, color: "var(--danger)" }}>{stats.again}</p>
            <p style={{ fontSize: 12, color: "var(--danger)", marginTop: 2 }}>Again</p>
          </div>
          <div style={{ background: "var(--warning-soft)", borderRadius: "var(--radius-sm)", padding: "14px 0" }}>
            <p style={{ fontSize: 24, fontWeight: 600, color: "var(--warning)" }}>{stats.good}</p>
            <p style={{ fontSize: 12, color: "var(--warning)", marginTop: 2 }}>Good</p>
          </div>
          <div style={{ background: "var(--success-soft)", borderRadius: "var(--radius-sm)", padding: "14px 0" }}>
            <p style={{ fontSize: 24, fontWeight: 600, color: "var(--success)" }}>{stats.easy}</p>
            <p style={{ fontSize: 12, color: "var(--success)", marginTop: 2 }}>Easy</p>
          </div>
        </div>

        <Btn variant="primary" size="lg" onClick={onBack} style={{ justifyContent: "center", width: "100%" }}>
          Back to Decks
        </Btn>
      </div>
    </div>
  );
}

function Flashcard({ card, flipped, onFlip }) {
  return (
    <div style={{ perspective: "1000px", marginBottom: 24 }}>
      <div
        onClick={onFlip}
        style={{
          position: "relative", cursor: "pointer", minHeight: 280,
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="glass-card"
          style={{
            position: "absolute", inset: 0,
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            padding: "36px 32px", textAlign: "center", minHeight: 280,
            background: "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-card-hover) 100%)",
          }}
        >
          <Badge color="accent">Question</Badge>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--text-primary)", lineHeight: 1.5, marginTop: 16 }}>
            {card.front}
          </p>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 20 }}>Tap to reveal answer</p>
        </div>

        {/* Back */}
        <div
          className="glass-card"
          style={{
            position: "absolute", inset: 0,
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            padding: "36px 32px", textAlign: "center", minHeight: 280,
            background: "linear-gradient(135deg, var(--accent-soft) 0%, var(--accent2-soft) 100%)",
          }}
        >
          <Badge color="cyan">Answer</Badge>
          <p style={{ fontSize: 16, color: "var(--text-primary)", lineHeight: 1.7, marginTop: 16 }}>
            {card.back}
          </p>
        </div>
      </div>
    </div>
  );
}

function RatingButtons({ onRate }) {
  const buttons = [
    { label: "Again", sub: "Forgot",     q: 0 },
    { label: "Good",  sub: "Remembered", q: 1 },
    { label: "Easy",  sub: "Perfect",    q: 2 },
  ];
  const colors = ["var(--danger)", "var(--warning)", "var(--success)"];

  return (
    <div className="animate-fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
      {buttons.map(({ label, sub, q }) => (
        <button
          key={q}
          onClick={() => onRate(q)}
          style={{
            padding: "16px 8px", borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)", background: "var(--bg-card)",
            cursor: "pointer", transition: "all 0.18s", backdropFilter: "blur(8px)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
        >
          <p style={{ fontWeight: 600, fontSize: 15, color: colors[q], marginBottom: 2 }}>{label}</p>
          <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{sub}</p>
        </button>
      ))}
    </div>
  );
}

export default function StudyPage() {
  const { decks, updateCard } = useDecks();

  const [flipped, setFlipped] = useState(false);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [sessionCards, setSessionCards] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionStats, setSessionStats] = useState({ again: 0, good: 0, easy: 0 });
  const [done, setDone] = useState(false);

  const dueDecks = useMemo(() => decks.filter((d) => d.cards.some(isDue)), [decks]);

  function startSession(deckId) {
    const deck = decks.find((d) => d.id === deckId);
    const cards = deck.cards.filter(isDue).map((c) => ({ ...c, deckId }));
    setSessionCards(cards);
    setCurrentIdx(0);
    setFlipped(false);
    setDone(false);
    setSessionStats({ again: 0, good: 0, easy: 0 });
    setSelectedDeck(deckId);
  }

  function handleRate(quality) {
    const card = sessionCards[currentIdx];
    const updated = getNextReview(card, quality);
    updateCard(card.deckId, updated);

    const key = quality === 0 ? "again" : quality === 1 ? "good" : "easy";
    setSessionStats((s) => ({ ...s, [key]: s[key] + 1 }));

    if (currentIdx + 1 >= sessionCards.length) {
      setDone(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setFlipped(false);
    }
  }

  if (!selectedDeck) return <DeckPicker dueDecks={dueDecks} onStart={startSession} />;
  if (done) return <SessionSummary stats={sessionStats} onBack={() => setSelectedDeck(null)} />;

  const card = sessionCards[currentIdx];
  const progress = (currentIdx / sessionCards.length) * 100;

  return (
    <div style={{ padding: "32px", maxWidth: 640, margin: "0 auto" }}>
      {/* Progress */}
      <div className="animate-fade-up" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <Btn variant="ghost" size="sm" onClick={() => setSelectedDeck(null)}>← Back</Btn>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{currentIdx + 1} / {sessionCards.length}</span>
        </div>
        <div style={{ background: "var(--bg-tag)", borderRadius: 99, height: 5 }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, var(--accent), var(--accent2))", borderRadius: 99, transition: "width 0.4s ease" }} />
        </div>
      </div>

      {/* Card */}
      <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <Flashcard card={card} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      </div>

      {/* Actions */}
      {flipped ? (
        <RatingButtons onRate={handleRate} />
      ) : (
        <div style={{ textAlign: "center" }}>
          <Btn variant="secondary" size="lg" onClick={() => setFlipped(true)} style={{ justifyContent: "center" }}>
            Reveal Answer
          </Btn>
        </div>
      )}
    </div>
  );
}
