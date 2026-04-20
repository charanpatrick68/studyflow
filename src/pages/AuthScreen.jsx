import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import Input from "../components/Input";
import Btn from "../components/Btn";
import ThemeToggle from "../components/ThemeToggle";

export default function AuthScreen() {
  const { login } = useAuth();
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    if (tab === "signup" && !name) { setError("Please enter your name."); return; }
    login({ name: name || email.split("@")[0], email });
  }

  return (
    <div
      style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", padding: 20,
        position: "relative", zIndex: 1,
      }}
    >
      {/* Decorative orbs */}
      <div style={{ position: "fixed", top: "10%", left: "8%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 70%)", pointerEvents: "none", animation: "float 6s ease-in-out infinite" }} />
      <div style={{ position: "fixed", bottom: "15%", right: "10%", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.14) 0%, transparent 70%)", pointerEvents: "none", animation: "float 8s ease-in-out infinite 2s" }} />

      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div className="animate-fade-up" style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 48, marginBottom: 8, display: "inline-block", animation: "float 4s ease-in-out infinite" }}>
            🧠
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: "var(--text-primary)", lineHeight: 1.1 }}>
            StudyFlow
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 6 }}>
            Master anything with spaced repetition
          </p>
        </div>

        {/* Card */}
        <div className="glass-card animate-fade-up" style={{ padding: 32, animationDelay: "0.1s" }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: "var(--bg-tag)", borderRadius: "var(--radius-sm)", padding: 4, marginBottom: 24 }}>
            {["login", "signup"].map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(""); }}
                style={{
                  flex: 1, padding: "8px 0",
                  borderRadius: "calc(var(--radius-sm) - 2px)",
                  border: "none", cursor: "pointer",
                  background: tab === t ? "var(--accent)" : "transparent",
                  color: tab === t ? "#fff" : "var(--text-muted)",
                  fontWeight: 500, fontSize: 14, transition: "all 0.18s",
                }}
              >
                {t === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {tab === "signup" && (
              <div>
                <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Full Name
                </label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Johnson" />
              </div>
            )}

            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Email
              </label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
            </div>

            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Password
              </label>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" type="password" />
            </div>

            {error && (
              <p style={{ color: "var(--danger)", fontSize: 13, padding: "8px 12px", background: "var(--danger-soft)", borderRadius: "var(--radius-sm)" }}>
                {error}
              </p>
            )}

            <Btn variant="primary" size="lg" onClick={handleSubmit} style={{ marginTop: 6, justifyContent: "center" }}>
              {tab === "login" ? "Sign In →" : "Create Account →"}
            </Btn>

            <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
              {tab === "login" ? "Demo: any email + password works" : "No real backend — safe to try anything"}
            </p>
          </div>
        </div>

        {/* Theme toggle */}
        <div style={{ position: "absolute", top: 16, right: 0 }}>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
