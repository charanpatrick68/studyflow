const INITIAL_DECKS = [
  {
    id: "d1",
    title: "JavaScript Fundamentals",
    emoji: "⚡",
    color: "#f59e0b",
    cards: [
      { id: "c1", front: "What is a closure?", back: "A function that retains access to its lexical scope even when executed outside that scope.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c2", front: "Explain event delegation", back: "Attaching a single event listener to a parent element to handle events from its children via bubbling.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c3", front: "What is the event loop?", back: "A mechanism that allows JS to perform non-blocking operations by offloading tasks to the browser and executing callbacks from the queue.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c4", front: "Difference between == and ===?", back: "== performs type coercion before comparing. === checks value AND type without coercion.", interval: 1, easeFactor: 2.5, repetitions: 0 },
    ],
  },
  {
    id: "d2",
    title: "React Core Concepts",
    emoji: "⚛️",
    color: "#06b6d4",
    cards: [
      { id: "c5", front: "What is the Virtual DOM?", back: "A lightweight in-memory representation of the real DOM. React diffs it to compute minimal updates.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c6", front: "When does useEffect run?", back: "After every render by default. With a dependency array, only when specified values change. Empty array = once on mount.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c7", front: "What is prop drilling?", back: "Passing props through multiple nested components that don't need the data themselves, just to reach a deeply nested child.", interval: 1, easeFactor: 2.5, repetitions: 0 },
    ],
  },
  {
    id: "d3",
    title: "Data Structures",
    emoji: "🌲",
    color: "#10b981",
    cards: [
      { id: "c8", front: "Time complexity of binary search?", back: "O(log n) — each step halves the search space on a sorted array.", interval: 1, easeFactor: 2.5, repetitions: 0 },
      { id: "c9", front: "What is a hash collision?", back: "When two different keys produce the same hash value. Handled via chaining (linked lists) or open addressing.", interval: 1, easeFactor: 2.5, repetitions: 0 },
    ],
  },
];

export default INITIAL_DECKS;
