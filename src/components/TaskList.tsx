import { useState } from "react";
import { Card, Input, Select, Empty, Space, Badge } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useTasks } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import type { Task } from "../types/Task";

// FIX: eliminado import "Title" (no se usaba → error TypeScript noUnusedLocals)
// FIX: eliminado prop "prefix" del Select (no existe en antd Select)

const { Option } = Select;

const TaskList = () => {
  const { tasks } = useTasks();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "todas" | "completadas" | "pendientes"
  >("todas");
  const [filterPriority, setFilterPriority] = useState<
    Task["priority"] | "todas"
  >("todas");

  const filtered = tasks.filter((task) => {
    const matchSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStatus =
      filterStatus === "todas"
        ? true
        : filterStatus === "completadas"
        ? task.completed
        : !task.completed;
    const matchPriority =
      filterPriority === "todas" ? true : task.priority === filterPriority;
    return matchSearch && matchStatus && matchPriority;
  });

  return (
    <Card
      title={
        <span style={{ fontSize: 16, fontWeight: 700, color: "#1677ff" }}>
          Lista de Tareas{" "}
          <Badge
            count={filtered.length}
            style={{ backgroundColor: "#1677ff" }}
          />
        </span>
      }
      style={{
        borderRadius: 12,
        boxShadow: "0 2px 12px rgba(22,119,255,0.08)",
      }}
    >
      {/* Buscador y filtros */}
      <Space
        direction="vertical"
        style={{ width: "100%", marginBottom: 16 }}
        size={8}
      >
        <Input
          prefix={<SearchOutlined style={{ color: "#aaa" }} />}
          placeholder="Buscar tarea..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
          size="middle"
        />
        <Space wrap>
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            style={{ width: 160 }}
          >
            <Option value="todas">📋 Todas</Option>
            <Option value="pendientes">⏳ Pendientes</Option>
            <Option value="completadas">✅ Completadas</Option>
          </Select>
          <Select
            value={filterPriority}
            onChange={setFilterPriority}
            style={{ width: 160 }}
          >
            <Option value="todas">🎯 Toda prioridad</Option>
            <Option value="Alta">🔴 Alta</Option>
            <Option value="Media">🟡 Media</Option>
            <Option value="Baja">🟢 Baja</Option>
          </Select>
        </Space>
      </Space>

      {/* Lista de tareas */}
      {filtered.length === 0 ? (
        <Empty
          description={
            tasks.length === 0
              ? "No hay tareas aún. ¡Agrega tu primera tarea!"
              : "No se encontraron tareas con esos filtros"
          }
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      ) : (
        filtered.map((task) => <TaskItem key={task.id} task={task} />)
      )}

      {tasks.length > 0 && (
        <div
          style={{
            marginTop: 12,
            color: "#999",
            fontSize: 12,
            textAlign: "right",
          }}
        >
          Mostrando {filtered.length} de {tasks.length} tareas
        </div>
      )}
    </Card>
  );
};

export default TaskList;
