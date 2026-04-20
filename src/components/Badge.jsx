export default function Badge({ children, color = "accent" }) {
  const colors = {
    accent: { bg: "var(--accent-soft)", text: "var(--accent)" },
    success: { bg: "var(--success-soft)", text: "var(--success)" },
    warning: { bg: "var(--warning-soft)", text: "var(--warning)" },
    danger: { bg: "var(--danger-soft)", text: "var(--danger)" },
    cyan: { bg: "var(--accent2-soft)", text: "var(--accent2)" },
  };
  const c = colors[color] || colors.accent;

  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        fontSize: 11,
        fontWeight: 600,
        padding: "3px 9px",
        borderRadius: 99,
        letterSpacing: "0.03em",
      }}
    >
      {children}
    </span>
  );
}
