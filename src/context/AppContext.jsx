import { createContext, useState, useCallback } from "react";
import INITIAL_DECKS from "../data/initialDecks";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [decks, setDecks] = useState(INITIAL_DECKS);

  const addDeck = useCallback(
    (deck) => setDecks((d) => [...d, deck]),
    []
  );

  const deleteDeck = useCallback(
    (id) => setDecks((d) => d.filter((x) => x.id !== id)),
    []
  );

  const addCard = useCallback(
    (deckId, card) =>
      setDecks((d) =>
        d.map((x) =>
          x.id === deckId ? { ...x, cards: [...x.cards, card] } : x
        )
      ),
    []
  );

  const deleteCard = useCallback(
    (deckId, cardId) =>
      setDecks((d) =>
        d.map((x) =>
          x.id === deckId
            ? { ...x, cards: x.cards.filter((c) => c.id !== cardId) }
            : x
        )
      ),
    []
  );

  const updateCard = useCallback(
    (deckId, card) =>
      setDecks((d) =>
        d.map((x) =>
          x.id === deckId
            ? { ...x, cards: x.cards.map((c) => (c.id === card.id ? card : c)) }
            : x
        )
      ),
    []
  );

  return (
    <AppContext.Provider
      value={{ decks, addDeck, deleteDeck, addCard, deleteCard, updateCard }}
    >
      {children}
    </AppContext.Provider>
  );
}
