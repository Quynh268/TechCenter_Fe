import React from "react";
import {
  UserOutlined,
  LockOutlined,
  HistoryOutlined,
  TransactionOutlined,
  CrownOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (key: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const items = [
    {
      key: "general",
      icon: <UserOutlined />,
      label: "Chung",
    },
    {
      key: "password",
      icon: <LockOutlined />,
      label: "Đổi mật khẩu",
    },
    {
      key: "transactions",
      icon: <HistoryOutlined />,
      label: "Lịch sử giao dịch",
    }
  ];

  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "8px",
        padding: "16px 0",
        height: "100%",
      }}
    >
      <Menu
        mode="vertical"
        selectedKeys={[activeTab]}
        onClick={(e) => setActiveTab(e.key)}
        items={items}
        style={{ borderRight: "none" }}
        className="account-settings-menu"
      />
      <style>{`
        .account-settings-menu .ant-menu-item-selected {
          background-color: #2e2c75 !important;
          color: #fff !important;
        }
        .account-settings-menu .ant-menu-item:hover {
          color: #2e2c75;
        }
        .account-settings-menu .ant-menu-item-selected:hover {
          color: #fff;
        }
        .vip-item {
          color: #1890ff;
        }
        .vip-item .anticon {
          color: #1890ff;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
