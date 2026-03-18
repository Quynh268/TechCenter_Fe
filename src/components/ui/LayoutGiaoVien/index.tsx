import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Dropdown, Layout, Menu, Space } from "antd";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AppDispatch } from "../../../store";
import { logoutGiaoVien } from "../../../store/features/authGiaoVien/authGiaoVienSlice";
import { giaoVienMenuItems } from "./giaovien.menu";
import { useInfoNguoiDungGiaoVien } from "../../../hooks/useInfoNguoiDungGiaoVien";

const { Header, Sider, Content } = Layout;

const LayoutGiaoVien: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const {} = useInfoNguoiDungGiaoVien();

  const handleLogout = () => {
    dispatch(logoutGiaoVien());
    navigate("/auth/login-giaovien");
    window.location.reload();
  };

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
    <Layout className="h-screen overflow-hidden bg-gray-50">
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(val) => setCollapsed(val)}
        width={260}
        theme="light"
        className="!bg-white shadow-xl z-20 border-r border-gray-100 relative"
        trigger={null}
      >
        {/* Logo Section */}
        <div
          className={`h-20 flex items-center justify-center border-b border-gray-100 ${
            collapsed ? "px-2" : "px-6"
          } transition-all duration-300`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
              TC
            </div>
            {!collapsed && (
              <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700 whitespace-nowrap">
                TechCenter
              </span>
            )}
          </div>
        </div>

        {/* Menu Section */}
        <div className="py-6 px-3">
          <Menu
            mode="inline"
            items={giaoVienMenuItems as any}
            selectedKeys={[
              location.pathname.includes("bai-tap-de-thi")
                ? "bai-tap-de-thi"
                : location.pathname.includes("lop-hoc-chi-tiet")
                ? "lop-hoc"
                : location.pathname.split("/").pop() || "dashboard",
            ]}
            className="!border-none"
            style={{ background: "transparent" }}
          />
        </div>

        {/* User Profile Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-gray-50/50 backdrop-blur-sm">
          <div
            className={`flex items-center ${
              collapsed ? "justify-center" : "gap-3"
            } transition-all duration-300`}
          >
            <Avatar
              size={40}
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              className="border-2 border-white shadow-md shrink-0"
            />
            {!collapsed && (
              <div className="flex-1 min-w-0 overflow-hidden">
                <div className="font-semibold text-gray-800 truncate">
                  Giáo Viên
                </div>
                <div className="text-xs text-gray-500 truncate">Teacher</div>
              </div>
            )}
            {!collapsed && (
              <Button
                type="text"
                icon={
                  <LogoutOutlined className="text-gray-400 hover:text-red-500 transition-colors" />
                }
                onClick={handleLogout}
                className="ml-auto"
              />
            )}
          </div>
        </div>
      </Sider>
      <Layout className="h-full flex flex-col">
        <Header className="!bg-white px-5 flex items-center justify-between shadow-sm border-b border-gray-100 z-10 shrink-0">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-lg w-10 h-10"
          />
          <Space size="middle">
            <Dropdown overlay={userMenu} trigger={["click"]}>
              <Avatar
                size="large"
                icon={<UserOutlined />}
                className="cursor-pointer bg-blue-500"
              />
            </Dropdown>
          </Space>
        </Header>
        <Content className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default LayoutGiaoVien;
