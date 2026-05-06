import { useState } from "react";
import { useHabitStore } from "../store/useHabitStore";
import { calculateStreak } from "../utils/helpers";
import { motion } from "framer-motion";

export default function HabitTracker() {
  const { tasks, addTask, toggle, progress, deleteTask } = useHabitStore();
  const [name, setName] = useState("");

  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  // last 7 days
  const getWeekDates = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  };

  const dates = getWeekDates();

  return (
    <div style={{ maxWidth: "900px", margin: "auto" }}>

      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Habit Tracker
      </h1>

      {/* ADD INPUT */}
      <div style={{ marginBottom: "20px" }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New habit..."
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px"
          }}
        />

        <button
          onClick={() => {
            if (!name.trim()) return;
            addTask({ name });
            setName("");
          }}
          style={{
            padding: "10px 16px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Add
        </button>
      </div>

      {/* HEADER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "180px repeat(7, 1fr)",
          marginBottom: "10px",
          fontWeight: "bold"
        }}
      >
        <div>Habit</div>
        {dates.map((d) => (
          <div key={d} style={{ textAlign: "center" }}>
            {d.slice(5)} {/* show MM-DD */}
          </div>
        ))}
      </div>

      {/* TASK LIST */}
      {tasks.map((task) => {
        const streak = calculateStreak(progress, task.id);

        return (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: "grid",
              gridTemplateColumns: "180px repeat(7, 1fr)",
              alignItems: "center",
              marginBottom: "12px",
              padding: "10px",
              borderRadius: "12px",
              background: "#ffffff",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
            }}
          >
            {/* LEFT */}
            <div>
              <div style={{ fontWeight: "600" }}>{task.name}</div>
              <div style={{ fontSize: "12px", color: "#666" }}>
                🔥 {streak} day streak
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  marginTop: "5px",
                  fontSize: "12px",
                  color: "red",
                  background: "none",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>

            {/* GRID */}
            {dates.map((date) => {
              const key = `${task.id}-${date}`;
              const status = progress[key];
              const isFuture = date > todayStr;

              return (
                <motion.div
                  key={date}
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    if (!isFuture) toggle(task.id, date);
                  }}
                  style={{
                    height: "32px",
                    width: "32px",
                    margin: "auto",
                    borderRadius: "8px",
                    cursor: isFuture ? "not-allowed" : "pointer",
                    background:
                      status === "done"
                        ? "#22c55e"
                        : status === "miss"
                          ? "#ef4444"
                          : "#e5e7eb",
                    opacity: isFuture ? 0.3 : 1
                  }}
                />
              );
            })}
          </motion.div>
        );
      })}

      {tasks.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "20px", color: "#888" }}>
          No habits yet. Add one above 👆
        </p>
      )}
    </div>
  );
}