const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --font-display: 'DM Serif Display', Georgia, serif;
    --font-body: 'DM Sans', sans-serif;
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --transition: 0.22s cubic-bezier(0.4,0,0.2,1);
  }

  .theme-light {
    --bg-page: #f0eef8;
    --bg-gradient: radial-gradient(ellipse 80% 60% at 20% -10%, #c4b5fd88 0%, transparent 60%),
                   radial-gradient(ellipse 60% 50% at 85% 15%, #a5f3fc66 0%, transparent 55%),
                   radial-gradient(ellipse 50% 60% at 50% 100%, #fde68a55 0%, transparent 60%),
                   linear-gradient(160deg, #ede9fe 0%, #f0f9ff 40%, #fefce8 100%);
    --bg-card: rgba(255,255,255,0.72);
    --bg-card-hover: rgba(255,255,255,0.88);
    --bg-sidebar: rgba(255,255,255,0.6);
    --bg-input: rgba(255,255,255,0.8);
    --bg-tag: rgba(139,92,246,0.1);
    --border: rgba(139,92,246,0.15);
    --border-strong: rgba(139,92,246,0.28);
    --text-primary: #1e1433;
    --text-secondary: #5b4e7a;
    --text-muted: #9585b4;
    --accent: #7c3aed;
    --accent-soft: #ede9fe;
    --accent2: #0891b2;
    --accent2-soft: #e0f2fe;
    --success: #059669;
    --success-soft: #d1fae5;
    --warning: #d97706;
    --warning-soft: #fef3c7;
    --danger: #dc2626;
    --danger-soft: #fee2e2;
    --shadow: 0 4px 24px rgba(124,58,237,0.10);
    --shadow-lg: 0 8px 40px rgba(124,58,237,0.16);
    --glass: blur(16px) saturate(1.4);
  }

  .theme-dark {
    --bg-page: #0d0b14;
    --bg-gradient: radial-gradient(ellipse 70% 55% at 15% 5%, #4c1d9588 0%, transparent 55%),
                   radial-gradient(ellipse 55% 45% at 88% 10%, #0e7490aa 0%, transparent 50%),
                   radial-gradient(ellipse 60% 50% at 50% 105%, #78350f66 0%, transparent 55%),
                   linear-gradient(155deg, #13002e 0%, #001a2e 45%, #120800 100%);
    --bg-card: rgba(255,255,255,0.05);
    --bg-card-hover: rgba(255,255,255,0.09);
    --bg-sidebar: rgba(255,255,255,0.04);
    --bg-input: rgba(255,255,255,0.06);
    --bg-tag: rgba(167,139,250,0.15);
    --border: rgba(167,139,250,0.12);
    --border-strong: rgba(167,139,250,0.25);
    --text-primary: #f0ebff;
    --text-secondary: #b8a8d8;
    --text-muted: #7864a8;
    --accent: #a78bfa;
    --accent-soft: rgba(167,139,250,0.15);
    --accent2: #22d3ee;
    --accent2-soft: rgba(34,211,238,0.12);
    --success: #34d399;
    --success-soft: rgba(52,211,153,0.12);
    --warning: #fbbf24;
    --warning-soft: rgba(251,191,36,0.12);
    --danger: #f87171;
    --danger-soft: rgba(248,113,113,0.12);
    --shadow: 0 4px 24px rgba(0,0,0,0.4);
    --shadow-lg: 0 8px 40px rgba(0,0,0,0.55);
    --glass: blur(20px) saturate(1.6);
  }

  body { font-family: var(--font-body); background: var(--bg-page); color: var(--text-primary); min-height: 100vh; }

  #studyflow-root {
    min-height: 100vh;
    background: var(--bg-gradient);
    background-attachment: fixed;
    transition: background var(--transition);
  }

  .glass-card {
    background: var(--bg-card);
    backdrop-filter: var(--glass);
    -webkit-backdrop-filter: var(--glass);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow);
    transition: background var(--transition), box-shadow var(--transition);
  }

  .glass-card:hover { background: var(--bg-card-hover); box-shadow: var(--shadow-lg); }

  button { font-family: var(--font-body); cursor: pointer; border: none; outline: none; }
  input, textarea { font-family: var(--font-body); outline: none; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes scaleIn { from { opacity:0; transform:scale(0.94); } to { opacity:1; transform:scale(1); } }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

  .animate-fade-up { animation: fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both; }
  .animate-scale-in { animation: scaleIn 0.35s cubic-bezier(0.4,0,0.2,1) both; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 99px; }

  #studyflow-root::before {
    content: '';
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
    opacity: 0.45;
  }
`;

export default globalStyles;
