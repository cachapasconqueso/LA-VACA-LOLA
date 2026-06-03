import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "antd";
import { TaskProvider } from "./context/TaskContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Stats from "./pages/Stats";

const { Header, Content } = Layout;

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Layout style={{ minHeight: "100vh", background: "#f5f7ff" }}>
          <Header
            style={{
              padding: 0,
              background: "#1677ff",
              position: "sticky",
              top: 0,
              zIndex: 100,
            }}
          >
            <div
              style={{
                maxWidth: 1100,
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                height: "100%",
              }}
            >
              <span
                style={{
                  color: "white",
                  fontWeight: 800,
                  fontSize: 18,
                  marginLeft: 24,
                  marginRight: 32,
                  letterSpacing: "-0.5px",
                  whiteSpace: "nowrap",
                }}
              >
                ✅ TaskFlow
              </span>
              <Navbar />
            </div>
          </Header>

          <Content style={{ background: "#f5f7ff" }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </Content>
        </Layout>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
