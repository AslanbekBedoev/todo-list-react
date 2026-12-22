import { useRef, useState } from "react";

export default function TaskForm({ onAdd }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(value);
    setValue("");
    inputRef.current?.focus();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} autoComplete="off">
      <label htmlFor="insertTask">create a new task →</label>
      <input
        ref={inputRef}
        id="insertTask"
        className="create-new-task"
        name="inputField"
        placeholder="input..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn">
        add
      </button>
    </form>
  );
}