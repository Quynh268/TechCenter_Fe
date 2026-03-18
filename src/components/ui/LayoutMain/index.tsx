import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Breadcrumb,
  Button,
  Dropdown,
  Layout,
  Menu,
  Space,
} from "antd";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
// import { logout } from "../../store/features/auth/authSlice";
// import { getMenuByRole } from "./utils";

const { Header, Sider, Content, Footer } = Layout;

const LayoutMain: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 🧠 Lấy role từ Redux hoặc localStorage
  const role =
    useSelector((state: any) => state.auth.user?.role) ||
    localStorage.getItem("role") ||
    "student";

  //   useEffect(() => {
  //     const items = getMenuByRole(role);
  //     setMenuItems(items);
  //   }, [role]);

  //   const handleLogout = () => {
  //     dispatch(logout());
  //     navigate("/auth/login");
  //     window.location.reload();
  //   };

  const userMenu = (
    <Menu selectable={false}>
      <Menu.Item key="profile" icon={<SettingOutlined />}>
        Hồ sơ
      </Menu.Item>
      <Menu.Divider />
      {/* <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
        Đăng xuất
      </Menu.Item> */}
    </Menu>
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(val) => setCollapsed(val)}
        theme="dark"
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 700,
          }}
        >
          {!collapsed ? "TECHCENTER" : "TC"}
        </div>
        <Menu theme="dark" mode="inline" items={menuItems} />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: "0 16px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Space align="center">
            <Button
              type="text"
              onClick={() => setCollapsed(!collapsed)}
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            />
            <Breadcrumb separator=">">
              <Breadcrumb.Item>Home</Breadcrumb.Item>
              <Breadcrumb.Item>{role}</Breadcrumb.Item>
            </Breadcrumb>
          </Space>

          <Dropdown overlay={userMenu} placement="bottomRight">
            <div
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Avatar icon={<UserOutlined />} />
              <div style={{ display: collapsed ? "none" : "block" }}>
                <div style={{ fontWeight: 600 }}>{role}</div>
                <div style={{ fontSize: 12, color: "#666" }}>Xin chào</div>
              </div>
            </div>
          </Dropdown>
        </Header>

        <Content style={{ margin: "16px" }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: "#fff",
              borderRadius: 8,
            }}
          >
            <Outlet />
          </div>
        </Content>

        <Footer style={{ textAlign: "center" }}>
          TechCenter ©{new Date().getFullYear()}
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutMain;
