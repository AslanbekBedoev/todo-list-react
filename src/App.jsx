import { useCallback, useEffect, useState } from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

const STORAGE_KEY = "todo.tasks.v1";

const uid = () =>
  crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const loadFromStorage = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(raw)) return [];
    return raw.map((t) => ({
      id: t.id ?? uid(),
      name: t.name ?? "",
      description: t.description ?? "",
      completed: Boolean(t.completed),
    }));
  } catch (e) {
    console.warn("Данные в localStorage повреждены, начинаем с пустого списка", e);
    return [];
  }
};

export default function App() {
  const [tasks, setTasks] = useState(loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.warn("Не удалось сохранить задачи:", e);
    }
  }, [tasks]);

  const addTask = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: uid(), name: trimmed, description: "", completed: false },
    ]);
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const updateDescription = useCallback((id, description) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, description } : t))
    );
  }, []);

  const moveTask = useCallback((id, direction) => {
    setTasks((prev) => {
      const i = prev.findIndex((t) => t.id === id);
      if (i < 0) return prev;
      const j = i + direction;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <main className="app-board">
      <h1>BEST TO DO LIST EVER</h1>

      <TaskForm onAdd={addTask} />

      <ul className="taskList">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleComplete}
            onDescriptionChange={updateDescription}
            onMove={moveTask}
            onDelete={deleteTask}
          />
        ))}
      </ul>
    </main>
  );
}