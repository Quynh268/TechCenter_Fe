import {
  BookOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Button, Card } from "antd";
import { useNavigate, useParams } from "react-router-dom";

type FeatureItem = {
  key: string;
  title: string;
  icon: React.ReactNode;
};

const features: FeatureItem[] = [
  {
    key: "baitap",
    title: "Bài tập",
    icon: <FileTextOutlined />,
  },
  {
    key: "dethi",
    title: "Đề thi",
    icon: <FolderOpenOutlined />,
  },
  {
    key: "danhsachhocvien",
    title: "Danh sách học viên",
    icon: <TeamOutlined />,
  },
  {
    key: "tailieu",
    title: "Tài liệu lớp học",
    icon: <BookOutlined />,
  },
];

const ChiTietLopHoc_HocVien = () => {
  const navigate = useNavigate();
  const { idLopHoc } = useParams<{ idLopHoc: string }>();

  const handleClick = (item: FeatureItem) => {
    if (!idLopHoc) return;

    switch (item.key) {
      case "baitap":
        break;
      case "dethi":
        navigate(
          `/hocvien/lop-hoc-hoc-vien/lop-hoc-chi-tiet/${idLopHoc}/bai-thi`
        );
        break;
      case "danhsachhocvien":
        navigate(
          `/hocvien/lop-hoc-hoc-vien/lop-hoc-chi-tiet/${idLopHoc}/danh-sach-hoc-vien`
        );
        break;
      case "tailieu":
        navigate(
          `/hocvien/lop-hoc-hoc-vien/lop-hoc-chi-tiet/${idLopHoc}/tai-lieu`
        );
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-[60vh]  flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Lớp học của bạn
        </h1>
        <p className="text-gray-500">
          Chọn chức năng để bắt đầu làm bài tập, xem đề thi hoặc nội dung khóa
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

export default ChiTietLopHoc_HocVien;
