// src/types/Task.ts
// Interface que representa una tarea tal como la devuelve el backend
export interface Task {
  id: number;
  title: string;
  priority: "Alta" | "Media" | "Baja";
  completed: boolean;
  createdAt?: string; // el backend incluye estas fechas
  updatedAt?: string;
}
