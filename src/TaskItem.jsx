import { useCallback, useLayoutEffect, useRef } from "react";

export default function TaskItem({
  task,
  onToggle,
  onDescriptionChange,
  onMove,
  onDelete,
}) {
  const taRef = useRef(null);

  const autoGrow = useCallback(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, []);

  // подгоняем высоту textarea после каждого изменения description
  useLayoutEffect(() => {
    autoGrow();
  }, [task.description, autoGrow]);

  return (
    <li className={`new-task-class${task.completed ? " completed" : ""}`}>
      <h3>{task.name}</h3>

      <textarea
        ref={taRef}
        className="description-text-area"
        placeholder="description"
        rows={1}
        value={task.description}
        onChange={(e) => onDescriptionChange(task.id, e.target.value)}
        onFocus={autoGrow}
        onBlur={autoGrow}
      />

      <div className="buttons-in-task">
        <button
          type="button"
          className="complete-button"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "uncomplete" : "complete"}
        </button>

        <button
          type="button"
          className="up-button"
          onClick={() => onMove(task.id, -1)}
        >
          ↑
        </button>

        <button
          type="button"
          className="down-button"
          onClick={() => onMove(task.id, 1)}
        >
          ↓
        </button>

        <button
          type="button"
          className="delete-task-btn"
          onClick={() => onDelete(task.id)}
        >
          delete task
        </button>
      </div>
    </li>
  );
}