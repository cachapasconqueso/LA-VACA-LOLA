import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Task } from "../types/Task";

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string, priority: Task["priority"]) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Estudiar React con TypeScript", priority: "Alta", completed: false },
    { id: 2, title: "Leer documentación de Ant Design", priority: "Media", completed: true },
    { id: 3, title: "Practicar hooks de React", priority: "Alta", completed: false },
  ]);

  const addTask = (title: string, priority: Task["priority"]) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      priority,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside TaskProvider");
  return ctx;
};
