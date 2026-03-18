import {
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  PlayCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Button, Card, Col, Empty, Row, Skeleton, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { khoaHocService } from "../../../services/khoaHoc/khoaHocService";

import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";
import { Interface } from "../../../types";

const { Title, Text } = Typography;

const KhoaHoc = () => {
  const { infoNguoiDung } = useInfoNguoiDung();
  const navigate = useNavigate();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;

  // Lấy danh sách khóa học đã đăng ký bằng idHocVien
  const {
    data: khoaHocData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["khoahoc-hocvien", idHocVien],
    queryFn: () => khoaHocService.getKhoaHocByHocVienId(idHocVien!),
    enabled: !!idHocVien,
  });

  // Sử dụng dữ liệu từ API
  const khoaHocList: Interface.KhoaHocDaDangKy[] = khoaHocData?.data || [];

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Chưa có";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "Chưa có";
      return date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      return "Chưa có";
    }
  };

  const getTrangThaiColor = (trangThai?: string) => {
    if (!trangThai) return "default";
    const trangThaiLower = trangThai.toLowerCase();
    if (
      trangThaiLower.includes("đã thanh toán") ||
      trangThaiLower.includes("hoàn thành")
    ) {
      return "green";
    }
    if (trangThaiLower.includes("chờ thanh toán")) {
      return "orange";
    }
    if (trangThaiLower.includes("đang học")) {
      return "blue";
    }
    return "default";
  };

  const renderLoading = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Skeleton.Input active size="large" style={{ width: 200 }} />
        <Skeleton.Button active size="large" />
      </div>
      <Row gutter={[16, 16]}>
        {[1, 2, 3].map((i) => (
          <Col xs={24} md={8} key={i}>
            <Card className="shadow-sm border-0">
              <Skeleton active avatar paragraph={{ rows: 1 }} />
            </Card>
          </Col>
        ))}
      </Row>
      <Row gutter={[20, 20]}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Col xs={24} sm={12} lg={8} key={i}>
            <Card
              cover={<Skeleton.Image active className="w-full h-40" />}
              className="shadow-sm rounded-lg overflow-hidden border-0"
              bodyStyle={{ padding: 12 }}
            >
              <Skeleton active paragraph={{ rows: 2 }} />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );

  if (isLoading) {
    return renderLoading();
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-gray-500">
              {error instanceof Error
                ? error.message
                : "Có lỗi xảy ra khi tải danh sách khóa học"}
            </span>
          }
        />
        <Button onClick={() => window.location.reload()}>Thử lại</Button>
      </div>
    );
  }

  if (khoaHocList.length === 0 && !isLoading && idHocVien) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Title level={3} className="m-0">
              Khóa học của tôi
            </Title>
            <Text type="secondary">Quản lý tiến độ học tập</Text>
          </div>
          <Button
            type="primary"
            icon={<BookOutlined />}
            onClick={() => navigate("/")}
          >
            Đăng ký mới
          </Button>
        </div>
        <div className="flex flex-col items-center justify-center min-h-[300px] bg-white rounded-lg shadow-sm border border-gray-100 p-8">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Bạn chưa đăng ký khóa học nào"
          >
            <Button
              type="primary"
              ghost
              icon={<BookOutlined />}
              onClick={() => navigate("/")}
              className="mt-4"
            >
              Khám phá ngay
            </Button>
          </Empty>
        </div>
      </div>
    );
  }

  const dangHocCount = khoaHocList.filter((item) =>
    item.trangThai?.toLowerCase().includes("đang học")
  ).length;

  const hoanThanhCount = khoaHocList.filter(
    (item) =>
      item.trangThai?.toLowerCase().includes("hoàn thành") ||
      item.trangThai?.toLowerCase().includes("đã hoàn thành")
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Title level={3} className="m-0 text-gray-800">
            Khóa học của tôi
          </Title>
          <Text type="secondary" className="text-sm">
            Quản lý và theo dõi tiến độ
          </Text>
        </div>
        <Button
          type="primary"
          icon={<BookOutlined />}
          onClick={() => navigate("/")}
          className="shadow-sm"
        >
          Đăng ký mới
        </Button>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card
            className="shadow-sm hover:shadow-md transition-all border-0 bg-blue-50/50"
            bodyStyle={{ padding: "16px" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <Text
                  type="secondary"
                  className="text-xs uppercase font-semibold"
                >
                  Tổng khóa học
                </Text>
                <div className="text-2xl font-bold text-blue-600 mt-1">
                  {khoaHocList.length}
                </div>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOutlined className="text-xl text-blue-600" />
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            className="shadow-sm hover:shadow-md transition-all border-0 bg-green-50/50"
            bodyStyle={{ padding: "16px" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <Text
                  type="secondary"
                  className="text-xs uppercase font-semibold"
                >
                  Đang học
                </Text>
                <div className="text-2xl font-bold text-green-600 mt-1">
                  {dangHocCount}
                </div>
              </div>
              <div className="p-2 bg-green-100 rounded-lg">
                <PlayCircleOutlined className="text-xl text-green-600" />
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            className="shadow-sm hover:shadow-md transition-all border-0 bg-purple-50/50"
            bodyStyle={{ padding: "16px" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <Text
                  type="secondary"
                  className="text-xs uppercase font-semibold"
                >
                  Hoàn thành
                </Text>
                <div className="text-2xl font-bold text-purple-600 mt-1">
                  {hoanThanhCount}
                </div>
              </div>
              <div className="p-2 bg-purple-100 rounded-lg">
                <CheckCircleOutlined className="text-xl text-purple-600" />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* List of Courses */}
      <Row gutter={[20, 20]}>
        {khoaHocList.map((khoaHoc: Interface.KhoaHocDaDangKy) => (
          <Col
            xs={24}
            sm={12}
            lg={8}
            key={khoaHoc.idDangKy || khoaHoc.idKhoaHoc}
          >
            <Card
              hoverable
              className="shadow-sm hover:shadow-lg transition-all duration-300 h-full border-gray-200"
              bodyStyle={{ padding: "12px" }}
              cover={
                <div className="relative h-40 overflow-hidden group">
                  <img
                    alt={khoaHoc.tenKhoaHoc}
                    src={
                      khoaHoc.anhDaiDien ||
                      `https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=${encodeURIComponent(
                        khoaHoc.tenKhoaHoc.substring(0, 20)
                      )}`
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {khoaHoc.trangThai && (
                    <div className="absolute top-2 right-2">
                      <Tag
                        color={getTrangThaiColor(khoaHoc.trangThai)}
                        className="m-0 shadow-sm border-0"
                      >
                        {khoaHoc.trangThai}
                      </Tag>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
              }
            >
              <div className="flex flex-col h-full">
                <div className="mb-2">
                  <h3
                    className="text-base font-bold text-gray-800 line-clamp-2 mb-2 min-h-[3rem]"
                    title={khoaHoc.tenKhoaHoc}
                  >
                    {khoaHoc.tenKhoaHoc}
                  </h3>
                  {khoaHoc.tenCapDo && (
                    <Tag
                      color={khoaHoc.mauSac || "blue"}
                      className="text-xs mr-0"
                    >
                      {khoaHoc.tenCapDo}
                    </Tag>
                  )}
                </div>

                <div className="mt-auto space-y-2 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <UserOutlined className="text-blue-500" />
                      <span
                        className="truncate max-w-[100px]"
                        title={khoaHoc.hoTenGV}
                      >
                        {khoaHoc.hoTenGV || "Chưa cập nhật"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CalendarOutlined className="text-green-500" />
                      <span>{formatDate(khoaHoc.ngayKhaiGiang)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <Button
                      type="primary"
                      size="small"
                      block
                      ghost
                      icon={<FileTextOutlined />}
                      onClick={() => navigate(`/courses/${khoaHoc.idKhoaHoc}`)}
                      className="rounded-md"
                    >
                      Chi tiết
                    </Button>
                    {khoaHoc.trangThai?.toLowerCase().includes("đang học") && (
                      <Button
                        size="small"
                        block
                        type="default"
                        icon={<CalendarOutlined />}
                        onClick={() => navigate("/hocvien/lichhoc")}
                        className="rounded-md"
                      >
                        Lịch học
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default KhoaHoc;
