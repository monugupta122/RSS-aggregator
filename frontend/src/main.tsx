import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Layout, Menu } from "antd";
import { ReadOutlined, UnorderedListOutlined } from "@ant-design/icons";
import Feeds from "@/pages/Feeds";
import Articles from "@/pages/Articles";
import ArticleDetail from "@/pages/ArticleDetail";
import "@ant-design/v5-patch-for-react-19";
import "antd/dist/reset.css";
import "./App.css";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const { Header, Sider, Content } = Layout;

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Layout style={{ minHeight: "100vh" }}>
          <Sider>
            <div
              style={{
                height: 48,
                margin: 16,
                color: "white",
                fontWeight: 700,
              }}
            >
              RSS Aggregator
            </div>
            <Menu theme="dark" defaultSelectedKeys={["articles"]} mode="inline">
              <Menu.Item key="articles" icon={<ReadOutlined />}>
                <Link to="/articles">Articles</Link>
              </Menu.Item>
              <Menu.Item key="feeds" icon={<UnorderedListOutlined />}>
                <Link to="/feeds">Feeds</Link>
              </Menu.Item>
            </Menu>
          </Sider>
          <Layout>
            <Header style={{ background: "#fff", padding: 0 }} />
            <Content style={{ margin: "16px" }}>
              <Routes>
                <Route path="/feeds" element={<Feeds />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/articles/:id" element={<ArticleDetail />} />
                <Route path="/" element={<Articles />} />
              </Routes>
            </Content>
          </Layout>
        </Layout>
        {process.env.NODE_ENV === "development" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
