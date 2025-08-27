import React, { useState, useEffect, useReducer, useRef, useMemo, useCallback } from "react";
import TodoInput from "./TodoInput";
import TodoListItems from "./TodoListItems";

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: number }
  | { type: "DELETE"; payload: number }
  | { type: "EDIT"; payload: { id: number; name: string } }
  | { type: "LOAD"; payload: Task[] };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), name: action.payload, completed: false }];
    case "TOGGLE":
      return state.map((t) => (t.id === action.payload ? { ...t, completed: !t.completed } : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.payload);
    case "EDIT":
      return state.map((t) => (t.id === action.payload.id ? { ...t, name: action.payload.name } : t));
    case "LOAD":
      return action.payload;
    default:
      return state;
  }
}

export default function TodoList() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [tasks, editingId]);

  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);

  const handleSubmit = () => {
    if (!input.trim()) {
      setError("Vui lòng nhập tên công việc!");
      return;
    }
    if (editingId) {
      dispatch({ type: "EDIT", payload: { id: editingId, name: input } });
      setEditingId(null);
    } else {
      dispatch({ type: "ADD", payload: input });
    }
    setInput("");
    setError("");
  };

  const handleToggle = useCallback((id: number) => {
    dispatch({ type: "TOGGLE", payload: id });
  }, []);

  const handleDelete = useCallback((id: number) => {
    dispatch({ type: "DELETE", payload: id });
  }, []);

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setInput(task.name);
  };

  return (
    <div className="container todo-container">
      <h3 className="text-center mb-3 fw-bold">Danh sách công việc</h3>

      <TodoInput
        input={input}
        setInput={setInput}
        inputRef={inputRef}
        error={error}
        editingId={editingId}
        onSubmit={handleSubmit}
      />

      <TodoListItems
        tasks={tasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={startEdit}
      />

      {tasks.length === 0 ? (
        <div className="text-center text-warning fw-medium">Chưa có công việc nào</div>
      ) : completedCount === 0 ? (
        <div className="text-center text-danger fw-medium">Chưa có công việc nào hoàn thành</div>
      ) : (
        <div className="text-center text-success fw-medium">
          {completedCount} / {tasks.length} công việc đã hoàn thành
        </div>
      )}
    </div>
  );
}