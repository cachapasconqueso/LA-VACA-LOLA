import { useNavigate, useLocation } from "react-router-dom";
import { Menu } from "antd";
import {
  HomeOutlined,
  UnorderedListOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Inicio",
    },
    {
      key: "/tasks",
      icon: <UnorderedListOutlined />,
      label: "Tareas",
    },
    {
      key: "/stats",
      icon: <BarChartOutlined />,
      label: "Estadísticas",
    },
  ];

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[location.pathname]}
      items={items}
      onClick={({ key }) => navigate(key)}
      theme="dark"
      style={{
        fontSize: "15px",
        fontWeight: 600,
        background: "transparent",
        borderBottom: "none",
        flex: 1,
      }}
    />
  );
};

export default Navbar;
