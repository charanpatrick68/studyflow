import { useAuth } from "../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";
import Btn from "./Btn";

const NAV_ITEMS = [
  { id: "dashboard", icon: "🏠", label: "Dashboard" },
  { id: "decks",     icon: "📚", label: "My Decks"  },
  { id: "study",     icon: "🎯", label: "Study Now" },
  { id: "stats",     icon: "📊", label: "Analytics" },
];

export default function Sidebar({ page, setPage }) {
  const { user, logout } = useAuth();

  return (
    <aside
      style={{
        width: 220, flexShrink: 0,
        background: "var(--bg-sidebar)",
        backdropFilter: "var(--glass)",
        WebkitBackdropFilter: "var(--glass)",
        borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column",
        padding: "24px 16px", gap: 4,
        position: "sticky", top: 0, height: "100vh", overflowY: "auto",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, paddingLeft: 6 }}>
        <span style={{ fontSize: 26 }}>🧠</span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-primary)" }}>
          StudyFlow
        </span>
      </div>

      {/* Nav links */}
      {NAV_ITEMS.map(({ id, icon, label }) => (
        <button
          key={id}
          onClick={() => setPage(id)}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px",
            borderRadius: "var(--radius-sm)",
            border: "none", cursor: "pointer", textAlign: "left",
            background: page === id ? "var(--accent-soft)" : "transparent",
            color: page === id ? "var(--accent)" : "var(--text-secondary)",
            fontWeight: page === id ? 500 : 400,
            fontSize: 14, transition: "all 0.15s",
            borderLeft: page === id ? "2px solid var(--accent)" : "2px solid transparent",
          }}
          onMouseEnter={(e) => { if (page !== id) e.currentTarget.style.background = "var(--bg-tag)"; }}
          onMouseLeave={(e) => { if (page !== id) e.currentTarget.style.background = "transparent"; }}
        >
          <span style={{ fontSize: 16 }}>{icon}</span>
          {label}
        </button>
      ))}

      {/* User footer */}
      <div style={{ marginTop: "auto", borderTop: "1px solid var(--border)", paddingTop: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, padding: "0 4px" }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 600, fontSize: 14, flexShrink: 0,
            }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div style={{ overflow: "hidden" }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.name}
            </p>
            <p style={{ fontSize: 11, color: "var(--text-muted)" }}>Student</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <ThemeToggle />
          <Btn variant="ghost" size="sm" onClick={logout} style={{ flex: 1, justifyContent: "center" }}>
            Sign Out
          </Btn>
        </div>
      </div>
    </aside>
  );
}
