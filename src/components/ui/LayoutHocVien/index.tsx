import {
  LogoutOutlined,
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
import React, { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../../../store";
import { logout } from "../../../store/features/auth/authSlice";
import { hocVienMenuItems } from "./hocvien.menu";
import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";

const { Header, Sider, Content, Footer } = Layout;

const LayoutHocVien: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const { infoNguoiDung } = useInfoNguoiDung();

  const displayName = infoNguoiDung?.hoTen || "Học viên";

  const initials = useMemo(() => {
    if (!displayName) return "HV";
    const parts = displayName.trim().split(" ");
    const first = parts[0]?.charAt(0) || "";
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last || first || "HV").toUpperCase();
  }, [displayName]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
    window.location.reload();
  };

  const path = location.pathname;
  const selectedKey = useMemo(() => {
    if (path.includes("khoaHoc")) return "khoaHoc";
    if (path.includes("lop-hoc-hoc-vien")) return "lopHoc";
    if (path.includes("lichhoc")) return "lichhoc";
    if (path.includes("ketqua")) return "ketqua";
    if (path.includes("taiKhoanHocVien")) return "taiKhoanHocVien";
    return "dashboard";
  }, [path]);

  const breadcrumbLabel = useMemo(() => {
    switch (selectedKey) {
      case "khoaHoc":
        return "Khóa học";
      case "lopHoc":
        return "Lớp học";
      case "lichhoc":
        return "Lịch học";
      case "ketqua":
        return "Kết quả thi";
      case "taiKhoanHocVien":
        return "Tài khoản";
      default:
        return "Dashboard";
    }
  }, [selectedKey]);

  const userMenu = (
    <Menu selectable={false}>
      <Menu.Item key="profile" icon={<SettingOutlined />}>
        Hồ sơ
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
        Đăng xuất
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(val) => setCollapsed(val)}
        theme="light"
        style={{ background: "#fff", boxShadow: "2px 0 8px rgba(0,0,0,0.05)" }}
        width={280}
      >
        <div
          className="logo"
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingLeft: 24,
            color: "#1890ff",
            fontWeight: 700,
            fontSize: 18,
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          {!collapsed ? "TechCenter" : "TC"}
        </div>

        <Menu
          theme="light"
          mode="inline"
          items={hocVienMenuItems as any}
          style={{ border: "none", padding: "16px 0" }}
          selectedKeys={[selectedKey]}
        />

        {/* User Section at Bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            right: 16,
            borderTop: "1px solid #f0f0f0",
            paddingTop: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar size={32} style={{ backgroundColor: "#87d068" }}>
              {initials}
            </Avatar>
            {!collapsed && (
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>
                  {displayName}
                </div>
                <div style={{ fontSize: 12, color: "#8c8c8c" }}>Học viên</div>
              </div>
            )}
          </div>
          <div style={{ marginTop: 8 }}>
            <Button
              type="text"
              icon={<LogoutOutlined />}
              onClick={handleLogout}
              style={{ padding: 0, height: "auto", color: "#8c8c8c" }}
            >
              {!collapsed && "Đăng xuất"}
            </Button>
          </div>
        </div>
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
              <Breadcrumb.Item
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/hocvien/dashboard")}
              >
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item>{breadcrumbLabel}</Breadcrumb.Item>
            </Breadcrumb>
          </Space>
          <Space>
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
                  <div
                    style={{
                      fontSize: 13,
                      color: "#666",
                      whiteSpace: "nowrap",
                      fontWeight: 500,
                    }}
                  >
                    Xin chào, {displayName.split(" ").slice(-1).join(" ")}
                  </div>
                </div>
              </div>
            </Dropdown>
          </Space>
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

export default LayoutHocVien;
