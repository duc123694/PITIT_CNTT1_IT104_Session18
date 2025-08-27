import React from "react";
import type { Task } from "./TodoList";

interface TodoItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export default function TodoItem({ task, onToggle, onDelete, onEdit }: TodoItemProps) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="form-check d-flex align-items-center">
        <input
          className="form-check-input me-2"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span
          className={task.completed ? "text-decoration-line-through text-muted" : ""}
        >
          {task.name}
        </span>
      </div>

      <div>
        <i
          className="fas fa-edit text-primary me-3"
          role="button"
          onClick={() => onEdit(task)}
        />
        <i
          className="fas fa-trash text-danger"
          role="button"
          onClick={() => onDelete(task.id)}
        />
      </div>
    </li>
  );
}