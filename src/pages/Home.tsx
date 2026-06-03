import { useNavigate } from "react-router-dom";
import { Button, Card, Typography, Space, Row, Col } from "antd";
import {
  UnorderedListOutlined,
  BarChartOutlined,
  CheckCircleFilled,
  ThunderboltFilled,
  RocketFilled,
} from "@ant-design/icons";
import { useTasks } from "../context/TaskContext";

const { Title, Paragraph, Text } = Typography;

const Home = () => {
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 16px" }}>
      {/* Encabezado principal */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          background: "linear-gradient(135deg, #1677ff 0%, #0958d9 100%)",
          borderRadius: 20,
          padding: "48px 32px",
          color: "white",
          boxShadow: "0 8px 32px rgba(22,119,255,0.25)",
        }}
      >
        <CheckCircleFilled
          style={{ fontSize: 56, marginBottom: 16, color: "#fff" }}
        />
        <Title level={1} style={{ color: "white", margin: 0, fontSize: 36 }}>
          Gestor de Tareas
        </Title>
        <Paragraph
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 17,
            marginTop: 12,
            marginBottom: 0,
          }}
        >
          Organiza tu día, gestiona tus prioridades y alcanza tus metas.
        </Paragraph>
        {pending > 0 && (
          <div
            style={{
              marginTop: 20,
              background: "rgba(255,255,255,0.18)",
              borderRadius: 10,
              padding: "10px 20px",
              display: "inline-block",
            }}
          >
            <Text style={{ color: "white", fontWeight: 700, fontSize: 15 }}>
              ⏳ Tienes {pending} tarea{pending !== 1 ? "s" : ""} pendiente
              {pending !== 1 ? "s" : ""}
            </Text>
          </div>
        )}
      </div>

      {/* Tarjetas de características */}
      <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
        <Col xs={24} sm={8}>
          <Card
            style={{
              borderRadius: 14,
              textAlign: "center",
              border: "1px solid #e6f0ff",
            }}
            styles={{ body: { padding: "24px 16px" } }}
          >
            <RocketFilled
              style={{ fontSize: 32, color: "#1677ff", marginBottom: 10 }}
            />
            <Title level={5} style={{ margin: 0 }}>
              Agregar Tareas
            </Title>
            <Text type="secondary" style={{ fontSize: 13 }}>
              Crea tareas con nombre y prioridad al instante
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card
            style={{
              borderRadius: 14,
              textAlign: "center",
              border: "1px solid #e6f0ff",
            }}
            styles={{ body: { padding: "24px 16px" } }}
          >
            <CheckCircleFilled
              style={{ fontSize: 32, color: "#52c41a", marginBottom: 10 }}
            />
            <Title level={5} style={{ margin: 0 }}>
              Completar & Filtrar
            </Title>
            <Text type="secondary" style={{ fontSize: 13 }}>
              Marca tareas y filtra por estado o prioridad
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card
            style={{
              borderRadius: 14,
              textAlign: "center",
              border: "1px solid #e6f0ff",
            }}
            styles={{ body: { padding: "24px 16px" } }}
          >
            <ThunderboltFilled
              style={{ fontSize: 32, color: "#faad14", marginBottom: 10 }}
            />
            <Title level={5} style={{ margin: 0 }}>
              Ver Estadísticas
            </Title>
            <Text type="secondary" style={{ fontSize: 13 }}>
              Visualiza tu progreso en tiempo real
            </Text>
          </Card>
        </Col>
      </Row>

      {/* Botones de navegación */}
      <Card
        style={{
          borderRadius: 14,
          textAlign: "center",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        }}
      >
        <Title level={4} style={{ marginBottom: 20 }}>
          ¿Por dónde empiezas?
        </Title>
        <Space size="large" wrap>
          <Button
            type="primary"
            size="large"
            icon={<UnorderedListOutlined />}
            onClick={() => navigate("/tasks")}
            style={{
              height: 48,
              paddingInline: 32,
              borderRadius: 10,
              fontSize: 15,
            }}
          >
            Ir a Tareas
          </Button>
          <Button
            size="large"
            icon={<BarChartOutlined />}
            onClick={() => navigate("/stats")}
            style={{
              height: 48,
              paddingInline: 32,
              borderRadius: 10,
              fontSize: 15,
            }}
          >
            Ir a Estadísticas
          </Button>
        </Space>
      </Card>
    </div>
  );
};

export default Home;
