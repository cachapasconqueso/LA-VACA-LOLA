// src/api/taskApi.ts
// Archivo central de conexión con el backend NestJS
// Todas las peticiones HTTP al servidor pasan por aquí

import axios from "axios";

// Instancia de axios apuntando al backend
const api = axios.create({
  baseURL: "http://localhost:3000", // URL del backend NestJS
});

// ─── Tipos para las peticiones ───────────────────────────────────────────────

interface CreateTaskPayload {
  title: string;
  priority: string;
}

interface UpdateTaskPayload {
  title?: string;
  priority?: string;
  completed?: boolean;
}

// ─── Funciones de la API ─────────────────────────────────────────────────────

/** GET /task — obtiene todas las tareas */
export const apiGetTasks = () =>
  api.get("/task");

/** POST /task — crea una nueva tarea */
export const apiCreateTask = (data: CreateTaskPayload) =>
  api.post("/task", data);

/** PATCH /task/:id — actualiza una tarea (título, prioridad o completada) */
export const apiUpdateTask = (id: number, data: UpdateTaskPayload) =>
  api.patch(`/task/${id}`, data);

/** DELETE /task/:id — elimina una tarea */
export const apiDeleteTask = (id: number) =>
  api.delete(`/task/${id}`);
