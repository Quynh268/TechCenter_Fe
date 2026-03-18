import { useState } from "react";
import {
  BookOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  TeamOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import { Card, Button } from "antd";
import { useNavigate } from "react-router-dom";
import DanhSachHocVien from "./DanhSachHocVien";
import TaiLieuLopHoc from "./TaiLieuLopHoc";
import BaiThiHocVien from "./BaiThiHocVien";

type FeatureItem = {
  key: string;
  title: string;
  icon: React.ReactNode;
};

const DetailLopHoc = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<string | null>(null);

  const features: FeatureItem[] = [
    {
      key: "danh-sach-hoc-vien",
      title: "Danh sách học viên",
      icon: <TeamOutlined />,
    },
    {
      key: "bai-thi-hoc-vien",
      title: "Bài thi học viên",
      icon: <FileTextOutlined />,
    },
    {
      key: "tai-lieu",
      title: "Tài liệu lớp học",
      icon: <BookOutlined />,
    },
  ];

  const handleClick = (item: FeatureItem) => {
    switch (item.key) {
      case "bai-tap":
      case "de-thi":
        navigate(`/giaovien/bai-tap-de-thi`);
        break;
      case "danh-sach-hoc-vien":
        setActiveView("danh-sach-hoc-vien");
        break;
      case "bai-thi-hoc-vien":
        setActiveView("bai-thi-hoc-vien");
        break;
      case "tai-lieu":
        setActiveView("tai-lieu");
        break;
      default:
        break;
    }
  };

  const handleBack = () => {
    setActiveView(null);
  };

  if (activeView === "danh-sach-hoc-vien") {
    return (
      <div className="min-h-[60vh] flex flex-col gap-6 p-6">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          className="self-start"
        >
          Quay lại
        </Button>
        <DanhSachHocVien />
      </div>
    );
  }

  if (activeView === "bai-thi-hoc-vien") {
    return (
      <div className="min-h-[60vh] flex flex-col gap-6 p-6">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          className="self-start"
        >
          Quay lại
        </Button>
        <BaiThiHocVien />
      </div>
    );
  }

  if (activeView === "tai-lieu") {
    return (
      <div className="min-h-[60vh] flex flex-col gap-6 p-6">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          className="self-start"
        >
          Quay lại
        </Button>
        <TaiLieuLopHoc />
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col gap-8 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Lớp học của bạn
        </h1>
        <p className="text-gray-500">
          Chọn chức năng để bắt đầu quản lý bài tập, đề thi hoặc nội dung khóa
          học
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item) => (
          <Card
            key={item.key}
            onClick={() => handleClick(item)}
            hoverable
            className="!border-0 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
            bodyStyle={{
              padding: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              minHeight: 140,
            }}
          >
            <div className="text-blue-600 text-4xl flex items-center justify-center">
              {item.icon}
            </div>
            <div className="text-base font-medium text-gray-800 text-center">
              {item.title}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DetailLopHoc;
