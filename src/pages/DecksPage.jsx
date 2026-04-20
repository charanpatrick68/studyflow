import { useState } from "react";
import { useDecks } from "../hooks/useDecks";
import { isDue } from "../utils/spacedRepetition";
import Btn from "../components/Btn";
import Badge from "../components/Badge";
import Input from "../components/Input";
import Textarea from "../components/Textarea";
import Modal from "../components/Modal";

const EMOJIS = ["📖","⚡","🌊","🧪","🌿","🎵","🏛️","🔬","💻","🗺️","🎯","🧠","🚀","⚗️","🌍"];
const COLORS = ["#7c3aed","#0891b2","#059669","#d97706","#dc2626","#db2777","#0d9488","#7c2d12"];

export default function DecksPage() {
  const { decks, addDeck, deleteDeck, addCard, deleteCard } = useDecks();

  const [showNewDeck, setShowNewDeck] = useState(false);
  const [showNewCard, setShowNewCard] = useState(null); // deckId or null
  const [expandedDeck, setExpandedDeck] = useState(null);
  const [deckForm, setDeckForm] = useState({ title: "", emoji: "📖", color: "#7c3aed" });
  const [cardForm, setCardForm] = useState({ front: "", back: "" });

  function handleCreateDeck() {
    if (!deckForm.title.trim()) return;
    addDeck({ ...deckForm, id: "d" + Date.now(), cards: [] });
    setDeckForm({ title: "", emoji: "📖", color: "#7c3aed" });
    setShowNewDeck(false);
  }

  function handleCreateCard(deckId) {
    if (!cardForm.front.trim() || !cardForm.back.trim()) return;
    addCard(deckId, { ...cardForm, id: "c" + Date.now(), interval: 1, easeFactor: 2.5, repetitions: 0 });
    setCardForm({ front: "", back: "" });
    setShowNewCard(null);
  }

  const labelStyle = {
    fontSize: 12, color: "var(--text-muted)", display: "block",
    marginBottom: 6, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em",
  };

  return (
    <div style={{ padding: "32px", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 34 }}>My Decks</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 2 }}>
            {decks.length} deck{decks.length !== 1 ? "s" : ""} · {decks.reduce((s, d) => s + d.cards.length, 0)} total cards
          </p>
        </div>
        <Btn variant="primary" onClick={() => setShowNewDeck(true)}>+ New Deck</Btn>
      </div>

      {/* Deck list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {decks.map((deck, i) => {
          const due = deck.cards.filter(isDue).length;
          const mastered = deck.cards.filter((c) => c.repetitions >= 3).length;
          const isExpanded = expandedDeck === deck.id;

          return (
            <div key={deck.id} className="glass-card animate-fade-up" style={{ overflow: "hidden", animationDelay: `${i * 0.06}s` }}>
              {/* Deck header row */}
              <div
                style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }}
                onClick={() => setExpandedDeck(isExpanded ? null : deck.id)}
              >
                <div style={{ width: 48, height: 48, borderRadius: "var(--radius-sm)", background: deck.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                  {deck.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <p style={{ fontWeight: 500, fontSize: 16, color: "var(--text-primary)" }}>{deck.title}</p>
                    {due > 0 && <Badge color="warning">{due} due</Badge>}
                    {mastered === deck.cards.length && deck.cards.length > 0 && <Badge color="success">✓ Mastered</Badge>}
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
                    {deck.cards.length} cards · {mastered} mastered
                  </p>
                </div>
                <span style={{ fontSize: 18, color: "var(--text-muted)", transition: "transform 0.2s", transform: isExpanded ? "rotate(90deg)" : "" }}>›</span>
              </div>

              {/* Expanded card list */}
              {isExpanded && (
                <div style={{ borderTop: "1px solid var(--border)", padding: "16px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>Cards ({deck.cards.length})</p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn variant="secondary" size="sm" onClick={() => { setShowNewCard(deck.id); setCardForm({ front: "", back: "" }); }}>
                        + Add Card
                      </Btn>
                      <Btn variant="danger" size="sm" onClick={() => deleteDeck(deck.id)}>Delete Deck</Btn>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10, maxHeight: 320, overflowY: "auto" }}>
                    {deck.cards.map((card) => (
                      <div key={card.id} style={{ background: "var(--bg-tag)", borderRadius: "var(--radius-sm)", padding: "12px 14px" }}>
                        <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", marginBottom: 4 }}>{card.front}</p>
                        <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
                          {card.back.length > 80 ? card.back.slice(0, 80) + "…" : card.back}
                        </p>
                        <div style={{ display: "flex", gap: 6, marginTop: 8, alignItems: "center" }}>
                          {card.repetitions >= 3 ? (
                            <Badge color="success">Mastered</Badge>
                          ) : isDue(card) ? (
                            <Badge color="warning">Due</Badge>
                          ) : (
                            <Badge color="cyan">Scheduled</Badge>
                          )}
                          <button
                            onClick={() => deleteCard(deck.id, card.id)}
                            style={{ marginLeft: "auto", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 16 }}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                    {deck.cards.length === 0 && (
                      <p style={{ fontSize: 13, color: "var(--text-muted)", gridColumn: "1/-1" }}>No cards yet. Add one!</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* New Deck Modal */}
      <Modal open={showNewDeck} onClose={() => setShowNewDeck(false)} title="Create New Deck">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={labelStyle}>Deck Title</label>
            <Input value={deckForm.title} onChange={(e) => setDeckForm((p) => ({ ...p, title: e.target.value }))} placeholder="e.g. React Hooks" />
          </div>

          <div>
            <label style={labelStyle}>Pick Emoji</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setDeckForm((p) => ({ ...p, emoji: e }))}
                  style={{
                    width: 38, height: 38, borderRadius: "var(--radius-sm)",
                    border: deckForm.emoji === e ? "2px solid var(--accent)" : "1px solid var(--border)",
                    background: deckForm.emoji === e ? "var(--accent-soft)" : "var(--bg-tag)",
                    fontSize: 20, cursor: "pointer",
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Color</label>
            <div style={{ display: "flex", gap: 8 }}>
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setDeckForm((p) => ({ ...p, color: c }))}
                  style={{
                    width: 30, height: 30, borderRadius: "50%", background: c, cursor: "pointer",
                    border: deckForm.color === c ? "3px solid var(--text-primary)" : "2px solid transparent",
                  }}
                />
              ))}
            </div>
          </div>

          <Btn variant="primary" onClick={handleCreateDeck} style={{ justifyContent: "center" }}>Create Deck</Btn>
        </div>
      </Modal>

      {/* New Card Modal */}
      <Modal open={!!showNewCard} onClose={() => setShowNewCard(null)} title="Add New Card">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={labelStyle}>Front (Question)</label>
            <Textarea value={cardForm.front} onChange={(e) => setCardForm((p) => ({ ...p, front: e.target.value }))} placeholder="What is..." rows={2} />
          </div>
          <div>
            <label style={labelStyle}>Back (Answer)</label>
            <Textarea value={cardForm.back} onChange={(e) => setCardForm((p) => ({ ...p, back: e.target.value }))} placeholder="It is..." rows={3} />
          </div>
          <Btn variant="primary" onClick={() => handleCreateCard(showNewCard)} style={{ justifyContent: "center" }}>Add Card</Btn>
        </div>
      </Modal>
    </div>
  );
}
