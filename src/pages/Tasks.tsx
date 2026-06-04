// src/pages/Tasks.tsx
import { Row, Col, Typography, Spin, Alert } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";

const { Title } = Typography;

const Tasks = () => {
  const { loading, error } = useTasks();

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 16px" }}>
      <Title level={2} style={{ marginBottom: 24, color: "#1677ff" }}>
        <UnorderedListOutlined style={{ marginRight: 10 }} />
        Mis Tareas
      </Title>

      {/* Error de conexión con el backend */}
      {error && (
        <Alert
          type="error"
          message="Error de conexión"
          description={error}
          showIcon
          style={{ marginBottom: 24, borderRadius: 10 }}
        />
      )}

      {/* Spinner mientras carga del backend */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <Spin size="large" tip="Cargando tareas desde el servidor..." />
        </div>
      ) : (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={9}>
            <TaskForm />
          </Col>
          <Col xs={24} lg={15}>
            <TaskList />
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Tasks;
