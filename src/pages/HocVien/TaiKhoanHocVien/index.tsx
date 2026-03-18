import React, { useState } from "react";
import { Row, Col, Typography } from "antd";
import Sidebar from "./components/Sidebar";
import General from "./components/General";
import Placeholder from "./components/Placeholder";

const { Title } = Typography;

const TaiKhoanHocVien: React.FC = () => {
  const [activeTab, setActiveTab] = useState("general");

  const renderContent = () => {
    switch (activeTab) {
      case "general":
        return <General />;
      case "password":
        return <Placeholder title="Đổi mật khẩu" />;
      case "transactions":
        return <Placeholder title="Lịch sử giao dịch" />;
      default:
        return <General />;
    }
  };

  return (
    <div style={{ padding: "0" }}>
      <Title level={4} style={{ marginBottom: "16px" }}>
        Cài đặt tài khoản
      </Title>
      <Row gutter={24}>
        <Col xs={24} md={6}>
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </Col>
        <Col xs={24} md={18}>
          {renderContent()}
        </Col>
      </Row>
    </div>
  );
};

export default TaiKhoanHocVien;
