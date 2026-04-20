export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(6px)",
        }}
      />

      {/* Panel */}
      <div
        className="glass-card animate-scale-in"
        style={{
          position: "relative", zIndex: 1,
          width: "100%", maxWidth: 520,
          padding: 28, maxHeight: "90vh", overflowY: "auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>{title}</h3>
          <button
            onClick={onClose}
            style={{
              background: "var(--bg-tag)", border: "none", borderRadius: 99,
              width: 32, height: 32, cursor: "pointer", color: "var(--text-secondary)",
              fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
