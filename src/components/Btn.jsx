export default function Btn({
  children,
  variant = "primary",
  onClick,
  style = {},
  disabled = false,
  size = "md",
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s ease",
    border: "none",
    whiteSpace: "nowrap",
    fontSize: size === "sm" ? 13 : size === "lg" ? 16 : 14,
    padding:
      size === "sm" ? "6px 14px" : size === "lg" ? "13px 28px" : "9px 20px",
    borderRadius:
      size === "lg" ? "var(--radius-md)" : "var(--radius-sm)",
    opacity: disabled ? 0.5 : 1,
  };

  const variants = {
    primary: {
      background: "var(--accent)",
      color: "#fff",
      boxShadow: "0 2px 12px rgba(124,58,237,0.35)",
    },
    secondary: {
      background: "var(--accent-soft)",
      color: "var(--accent)",
      border: "1px solid var(--border-strong)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-secondary)",
      border: "1px solid var(--border)",
    },
    danger: {
      background: "var(--danger-soft)",
      color: "var(--danger)",
      border: "1px solid rgba(220,38,38,0.2)",
    },
    success: {
      background: "var(--success-soft)",
      color: "var(--success)",
      border: "1px solid rgba(5,150,105,0.2)",
    },
  };

  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (!disabled)
          e.currentTarget.style.transform = "translateY(-1px) scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      {children}
    </button>
  );
}
