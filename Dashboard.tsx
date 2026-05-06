import { useHabitStore } from "../store/useHabitStore";

export default function Dashboard() {
  const { tasks, progress } = useHabitStore();

  const today = new Date().toISOString().split("T")[0];

  const completed = tasks.filter(
    (t) => progress[`${t.id}-${today}`] === "done"
  ).length;

  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>{percent}% completed today</p>
    </div>
  );
}