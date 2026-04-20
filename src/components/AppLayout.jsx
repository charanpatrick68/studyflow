import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardPage from "../pages/DashboardPage";
import DecksPage from "../pages/DecksPage";
import StudyPage from "../pages/StudyPage";
import StatsPage from "../pages/StatsPage";

const PAGES = {
  dashboard: DashboardPage,
  decks: DecksPage,
  study: StudyPage,
  stats: StatsPage,
};

export default function AppLayout() {
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGES[page] || DashboardPage;

  return (
    <div style={{ display: "flex", minHeight: "100vh", position: "relative", zIndex: 1 }}>
      <Sidebar page={page} setPage={setPage} />
      <main style={{ flex: 1, overflowY: "auto", minWidth: 0 }}>
        <PageComponent setPage={setPage} />
      </main>
    </div>
  );
}
