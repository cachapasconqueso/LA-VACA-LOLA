// src/context/TaskContext.tsx
// Estado global de la aplicación conectado al backend NestJS
// Cada operación (agregar, eliminar, completar) hace una petición HTTP real

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Task } from "../types/Task";
import {
  apiGetTasks,
  apiCreateTask,
  apiUpdateTask,
  apiDeleteTask,
} from "../api/taskApi";

// ─── Tipos del Context ────────────────────────────────────────────────────────

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (title: string, priority: Task["priority"]) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
}

// ─── Creación del Context ─────────────────────────────────────────────────────

const TaskContext = createContext<TaskContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Al montar el componente, cargamos las tareas desde el backend
  // Equivale a: GET http://localhost:3000/task
  useEffect(() => {
    const cargarTareas = async () => {
      try {
        setLoading(true);
        const response = await apiGetTasks();
        setTasks(response.data);        // guardamos las tareas en el estado
      } catch {
        setError("No se pudo conectar con el servidor. ¿Está el backend corriendo?");
      } finally {
        setLoading(false);
      }
    };

    cargarTareas();
  }, []); // [] = solo se ejecuta una vez al cargar la página

  // ─── CREAR tarea ─────────────────────────────────────────────────────────
  // POST http://localhost:3000/task
  const addTask = async (title: string, priority: Task["priority"]) => {
    try {
      const response = await apiCreateTask({ title, priority });
      const nuevaTarea: Task = response.data;
      // Agregamos la nueva tarea al inicio de la lista
      setTasks((prev) => [nuevaTarea, ...prev]);
    } catch {
      setError("Error al crear la tarea");
    }
  };

  // ─── ELIMINAR tarea ───────────────────────────────────────────────────────
  // DELETE http://localhost:3000/task/:id
  const deleteTask = async (id: number) => {
    try {
      await apiDeleteTask(id);
      // Quitamos la tarea del estado local
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Error al eliminar la tarea");
    }
  };

  // ─── COMPLETAR / DESCOMPLETAR tarea ──────────────────────────────────────
  // PATCH http://localhost:3000/task/:id  con { completed: true/false }
  const toggleTask = async (id: number) => {
    // Buscamos la tarea actual para invertir su estado
    const tarea = tasks.find((t) => t.id === id);
    if (!tarea) return;

    try {
      const response = await apiUpdateTask(id, {
        completed: !tarea.completed, // invertimos: true→false, false→true
      });
      const tareaActualizada: Task = response.data;
      // Actualizamos solo esa tarea en el estado
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? tareaActualizada : t))
      );
    } catch {
      setError("Error al actualizar la tarea");
    }
  };

  return (
    <TaskContext.Provider
      value={{ tasks, loading, error, addTask, deleteTask, toggleTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// ─── Hook personalizado ────────────────────────────────────────────────────────

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside TaskProvider");
  return ctx;
};
