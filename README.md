# 🧠 StudyFlow

An AI-powered flashcard app with spaced repetition (SM-2 algorithm), progress analytics, and a beautiful dark/light theme.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── context/
│   ├── AppContext.jsx       # Decks state + CRUD (createContext)
│   ├── AuthContext.jsx      # User login / logout
│   └── ThemeContext.jsx     # Dark / light theme toggle
│
├── hooks/
│   ├── useAuth.js           # Consumes AuthContext
│   ├── useDecks.js          # Consumes AppContext
│   └── useTheme.js          # Consumes ThemeContext
│
├── utils/
│   └── spacedRepetition.js  # SM-2 algorithm: getNextReview(), isDue()
│
├── data/
│   └── initialDecks.js      # Seed flashcard data
│
├── styles/
│   └── globalStyles.js      # CSS variables, theme classes, animations
│
├── components/
│   ├── AppLayout.jsx        # Sidebar + page router shell
│   ├── Sidebar.jsx          # Navigation + user footer
│   ├── ThemeToggle.jsx      # ☀️ / 🌙 button
│   ├── Btn.jsx              # Reusable button (variants: primary/secondary/ghost/danger/success)
│   ├── Badge.jsx            # Pill badge (variants: accent/success/warning/danger/cyan)
│   ├── Input.jsx            # Controlled text input
│   ├── Textarea.jsx         # Controlled textarea
│   ├── Modal.jsx            # Backdrop + glass panel modal
│   └── ProgressRing.jsx     # Circular SVG progress indicator
│
├── pages/
│   ├── AuthScreen.jsx       # Login / sign-up page
│   ├── DashboardPage.jsx    # Overview, stats, recent decks
│   ├── DecksPage.jsx        # Full CRUD for decks and cards
│   ├── StudyPage.jsx        # Flashcard review session
│   └── StatsPage.jsx        # Per-deck analytics
│
├── App.jsx                  # Provider tree + Root renderer
└── main.jsx                 # ReactDOM entry point
```

---

## ⚛️ React Concepts Used

| Concept | Where |
|---|---|
| `useState` | Every page and form component |
| `useEffect` | Ready for Firebase listeners |
| `useContext` | `useAuth`, `useDecks`, `useTheme` hooks |
| `useCallback` | All CRUD functions in `AppContext` |
| `useMemo` | Stats computation in Dashboard & StatsPage |
| Context API | `ThemeContext`, `AuthContext`, `AppContext` |
| Conditional rendering | Auth gate, session states, expanded decks |
| Lifting state up | Deck/card state lifted to `AppContext` |
| Controlled components | All inputs and forms |
| Component composition | Reusable `Btn`, `Badge`, `Modal`, etc. |

---

## 🔐 Adding Firebase (next step)

Replace the mock `login` in `AuthContext.jsx` with:

```js
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";

const login = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  setUser(result.user);
};
```

Replace `useState(INITIAL_DECKS)` in `AppContext.jsx` with a Firestore `onSnapshot` listener.

---

## 🌐 Deploy

```bash
npm run build
# Upload /dist to Vercel or Netlify
```
"# studyflow" 
