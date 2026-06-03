import { useState } from "react";
import { Form, Input, Select, Button, Card, message } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";

import { useTasks } from "../context/TaskContext";
import type { Task } from "../types/Task";

const { Option } = Select;

const TaskForm = () => {
  const { addTask } = useTasks();
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: { title: string; priority: Task["priority"] }) => {
    setLoading(true);
    setTimeout(() => {
      addTask(values.title.trim(), values.priority);
      messageApi.success(`✅ Tarea "${values.title}" agregada con éxito`);
      form.resetFields();
      setLoading(false);
    }, 400);
  };

  return (
    <>
      {contextHolder}
      <Card
        title={
          <span style={{ fontSize: 16, fontWeight: 700, color: "#1677ff" }}>
            <PlusCircleOutlined style={{ marginRight: 8 }} />
            Nueva Tarea
          </span>
        }
        style={{
          borderRadius: 12,
          boxShadow: "0 2px 12px rgba(22,119,255,0.08)",
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ priority: "Media" }}
        >
          <Form.Item
            label="Nombre de la tarea"
            name="title"
            rules={[
              { required: true, message: "Por favor ingresa el nombre de la tarea" },
              { min: 3, message: "El nombre debe tener al menos 3 caracteres" },
            ]}
          >
            <Input
              placeholder="Ej: Estudiar componentes de React..."
              size="large"
              allowClear
            />
          </Form.Item>

          <Form.Item
            label="Prioridad"
            name="priority"
            rules={[{ required: true, message: "Selecciona una prioridad" }]}
          >
            <Select size="large" placeholder="Selecciona la prioridad">
              <Option value="Alta">🔴 Alta</Option>
              <Option value="Media">🟡 Media</Option>
              <Option value="Baja">🟢 Baja</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              icon={<PlusCircleOutlined />}
              block
            >
              Agregar Tarea
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default TaskForm;
