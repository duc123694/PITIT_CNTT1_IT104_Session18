import React from "react";
import type { Task } from "./TodoList";
import TodoItem from "./TodoItem";

interface TodoListItemsProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export default function TodoListItems({ tasks, onToggle, onDelete, onEdit }: TodoListItemsProps) {
  return (
    <ul className="list-group my-3">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}