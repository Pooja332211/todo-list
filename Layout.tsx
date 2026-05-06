import { Link } from "react-router-dom";

export default function Layout({ children }: any) {
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: 200, background: "#111", color: "#fff", padding: 20 }}>
        <Link to="/">Dashboard</Link><br />
        <Link to="/habits">Habits</Link><br />
        <Link to="/settings">Settings</Link><br />
        <Link to="/leaderboard">Leaderboard</Link>
      </aside>

      <main style={{ flex: 1, padding: 20 }}>
        {children}
      </main>
    </div>
  );
}