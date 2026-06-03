import { Row, Col, Card, Statistic, Typography, Progress, Tag, Empty } from "antd";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  UnorderedListOutlined,
  TrophyFilled,
  BarChartOutlined,
} from "@ant-design/icons";
import { useTasks } from "../context/TaskContext";

const { Title, Text } = Typography;

const Stats = () => {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const byPriority = {
    Alta: tasks.filter((t) => t.priority === "Alta").length,
    Media: tasks.filter((t) => t.priority === "Media").length,
    Baja: tasks.filter((t) => t.priority === "Baja").length,
  };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 16px" }}>
      <Title level={2} style={{ marginBottom: 24, color: "#1677ff" }}>
        <BarChartOutlined style={{ marginRight: 10 }} />
        Estadísticas
      </Title>

      {/* Tarjetas principales */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card
            style={{ borderRadius: 14, borderTop: "4px solid #1677ff" }}
            styles={{ body: { padding: "24px 20px" } }}
          >
            <Statistic
              title="Total de Tareas"
              value={total}
              prefix={<UnorderedListOutlined style={{ color: "#1677ff" }} />}
              valueStyle={{ color: "#1677ff", fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card
            style={{ borderRadius: 14, borderTop: "4px solid #52c41a" }}
            styles={{ body: { padding: "24px 20px" } }}
          >
            <Statistic
              title="Completadas"
              value={completed}
              prefix={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
              valueStyle={{ color: "#52c41a", fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card
            style={{ borderRadius: 14, borderTop: "4px solid #faad14" }}
            styles={{ body: { padding: "24px 20px" } }}
          >
            <Statistic
              title="Pendientes"
              value={pending}
              prefix={<ClockCircleOutlined style={{ color: "#faad14" }} />}
              valueStyle={{ color: "#faad14", fontWeight: 700 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Progreso general */}
      <Card
        style={{
          borderRadius: 14,
          marginBottom: 24,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <TrophyFilled style={{ fontSize: 22, color: "#faad14" }} />
          <Title level={4} style={{ margin: 0 }}>
            Progreso General
          </Title>
        </div>
        {total === 0 ? (
          <Empty
            description="Aún no tienes tareas"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <>
            <Progress
              percent={percent}
              status={percent === 100 ? "success" : "active"}
              strokeColor={{
                "0%": "#1677ff",
                "100%": "#52c41a",
              }}
              size={{ height: 14 }}
              style={{ marginBottom: 8 }}
            />
            <Text type="secondary">
              {percent === 100
                ? "🎉 ¡Felicidades! Completaste todas tus tareas"
                : `Has completado el ${percent}% de tus tareas`}
            </Text>
          </>
        )}
      </Card>

      {/* Distribución por prioridad */}
      <Card style={{ borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <Title level={4} style={{ marginBottom: 20 }}>
          Tareas por Prioridad
        </Title>
        {total === 0 ? (
          <Empty
            description="No hay datos disponibles"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <Row gutter={[16, 16]}>
            {(["Alta", "Media", "Baja"] as const).map((p) => {
              const count = byPriority[p];
              const pct =
                total === 0 ? 0 : Math.round((count / total) * 100);
              const color =
                p === "Alta"
                  ? "#ff4d4f"
                  : p === "Media"
                  ? "#faad14"
                  : "#52c41a";
              return (
                <Col xs={24} sm={8} key={p}>
                  <div
                    style={{
                      background: `${color}10`,
                      borderRadius: 12,
                      padding: "16px 20px",
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      <Tag
                        color={
                          p === "Alta"
                            ? "red"
                            : p === "Media"
                            ? "orange"
                            : "green"
                        }
                      >
                        {p}
                      </Tag>
                      <Text strong style={{ fontSize: 20, color }}>
                        {count}
                      </Text>
                    </div>
                    <Progress
                      percent={pct}
                      showInfo={false}
                      strokeColor={color}
                      size="small"
                    />
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {pct}% del total
                    </Text>
                  </div>
                </Col>
              );
            })}
          </Row>
        )}
      </Card>
    </div>
  );
};

export default Stats;
