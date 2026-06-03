import { Card, Tag, Button, Tooltip, Space, Typography } from "antd";
import {
  CheckCircleOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import type { Task } from "../types/Task"; 
import { useTasks } from "../context/TaskContext";

const { Text } = Typography;

interface TaskItemProps {
  task: Task;
}

const priorityColors: Record<Task["priority"], string> = {
  Alta: "red",
  Media: "orange",
  Baja: "green",
};

const borderColors: Record<Task["priority"], string> = {
  Alta: "#ff4d4f",
  Media: "#faad14",
  Baja: "#52c41a",
};

const TaskItem = ({ task }: TaskItemProps) => {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <Card
      size="small"
      style={{
        marginBottom: 12,
        borderRadius: 10,
        borderLeft: `4px solid ${task.completed ? "#52c41a" : borderColors[task.priority]}`,
        opacity: task.completed ? 0.75 : 1,
        transition: "all 0.3s ease",
        boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
      }}
      styles={{ body: { padding: "12px 16px" } }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        {/* Info de tarea */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            {task.completed ? (
              <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 16 }} />
            ) : (
              <ClockCircleOutlined style={{ color: "#faad14", fontSize: 16 }} />
            )}
            <Text
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "#aaa" : "#222",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {task.title}
            </Text>
          </div>
          <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
            <Tag color={priorityColors[task.priority]}>
              Prioridad: {task.priority}
            </Tag>
            <Tag color={task.completed ? "success" : "warning"}>
              {task.completed ? "Completada" : "Pendiente"}
            </Tag>
          </div>
        </div>

        {/* Acciones */}
        <Space>
          <Tooltip
            title={
              task.completed
                ? "Marcar como pendiente"
                : "Marcar como completada"
            }
          >
            <Button
              type={task.completed ? "default" : "primary"}
              icon={<CheckCircleOutlined />}
              size="small"
              onClick={() => toggleTask(task.id)}
              style={
                task.completed
                  ? {}
                  : { background: "#52c41a", borderColor: "#52c41a" }
              }
            >
              {task.completed ? "Deshacer" : "Completar"}
            </Button>
          </Tooltip>
          <Tooltip title="Eliminar tarea">
            <Button
              danger
              icon={<DeleteOutlined />}
              size="small"
              onClick={() => deleteTask(task.id)}
            >
              Eliminar
            </Button>
          </Tooltip>
        </Space>
      </div>
    </Card>
  );
};

export default TaskItem;
