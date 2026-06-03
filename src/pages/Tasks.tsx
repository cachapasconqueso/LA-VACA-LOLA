import { Row, Col, Typography } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const { Title } = Typography;

const Tasks = () => {
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 16px" }}>
      <Title level={2} style={{ marginBottom: 24, color: "#1677ff" }}>
        <UnorderedListOutlined style={{ marginRight: 10 }} />
        Mis Tareas
      </Title>

      <Row gutter={[24, 24]}>
        {/* Formulario — columna izquierda en pantallas grandes */}
        <Col xs={24} lg={9}>
          <TaskForm />
        </Col>

        {/* Lista de tareas */}
        <Col xs={24} lg={15}>
          <TaskList />
        </Col>
      </Row>
    </div>
  );
};

export default Tasks;
