import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      title="Toggle theme"
      style={{
        width: 44, height: 44,
        borderRadius: "var(--radius-sm)",
        background: "var(--bg-tag)",
        border: "1px solid var(--border)",
        color: "var(--text-primary)",
        fontSize: 20,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        transition: "all 0.2s",
        flexShrink: 0,
      }}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
