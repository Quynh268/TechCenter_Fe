import { useQuery } from "@tanstack/react-query";
import { Table, Tag, Typography, Card, Empty, Spin } from "antd";
import { useParams } from "react-router-dom";
import { lopHocService } from "../../../../../services/lopHoc/lopHocService";
import { Interface } from "../../../../../types";
import { CalendarOutlined, EnvironmentOutlined } from "@ant-design/icons";

const { Title } = Typography;

const DanhSachHocVien = () => {
  const { idLopHoc } = useParams<{ idLopHoc: string }>();
  const { data, isLoading } = useQuery({
    queryKey: ["danhSachHocVien", idLopHoc],
    queryFn: async () => {
      if (!idLopHoc) {
        return [];
      }
      const res = await lopHocService.getDanhSachHocVienByIdLopHoc(
        Number(idLopHoc)
      );
      // Service trả về res, và apiService interceptor trả về response.data
      // Nên res có thể là Interface.Response<HocVienResponse[]> hoặc HocVienResponse[]
      return Array.isArray(res)
        ? res
        : ((res as any)?.data as Interface.HocVienResponse[]) || [];
    },
    enabled: !!idLopHoc,
  });

  const hocVienList = (data as Interface.HocVienResponse[]) || [];

  const columns = [
    {
      title: "STT",
      key: "stt",
      width: 70,
      align: "center" as const,
      render: (_: any, __: any, index: number) => (
        <span className="font-medium text-gray-600">{index + 1}</span>
      ),
    },
    {
      title: "Họ và tên",
      dataIndex: "hoTenHv",
      key: "hoTenHv",
      render: (text: string) => (
        <span className="font-medium text-gray-900">{text || "-"}</span>
      ),
    },
    {
      title: "Giới tính",
      dataIndex: "gioiTinhHv",
      key: "gioiTinhHv",
      width: 120,
      render: (gender: string | null) => {
        if (!gender) return <Tag>-</Tag>;
        const isMale =
          gender.toLowerCase().includes("nam") || gender.toLowerCase() === "m";
        return <Tag color={isMale ? "blue" : "pink"}>{gender}</Tag>;
      },
    },
    {
      title: "Ngày sinh",
      dataIndex: "ngaySinhHv",
      key: "ngaySinhHv",
      width: 150,
      render: (date: string | null) => {
        if (!date) return <span className="text-gray-400">-</span>;
        try {
          return (
            <div className="flex items-center gap-1 text-sm">
              <CalendarOutlined className="text-gray-400" />
              <span>{new Date(date).toLocaleDateString("vi-VN")}</span>
            </div>
          );
        } catch {
          return <span className="text-gray-400">-</span>;
        }
      },
    },
    {
      title: "Địa chỉ",
      dataIndex: "diaChiHv",
      key: "diaChiHv",
      ellipsis: true,
      render: (address: string | null) => {
        if (!address) return <span className="text-gray-400">-</span>;
        return (
          <div className="flex items-center gap-1 text-sm">
            <EnvironmentOutlined className="text-gray-400" />
            <span className="text-gray-700">{address}</span>
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <Title level={3} className="mb-1">
          Danh sách học viên
        </Title>
        <p className="text-gray-500 text-sm">
          Tổng số học viên:{" "}
          <span className="font-semibold text-blue-600">
            {hocVienList.length}
          </span>
        </p>
      </div>

      <Card className="shadow-sm">
        {isLoading ? (
          <div className="text-center py-12">
            <Spin size="large" />
            <div className="mt-4 text-gray-500">
              Đang tải danh sách học viên...
            </div>
          </div>
        ) : hocVienList.length === 0 ? (
          <Empty
            description="Chưa có học viên nào trong lớp học này"
            className="py-12"
          />
        ) : (
          <Table
            columns={columns}
            dataSource={hocVienList}
            loading={isLoading}
            rowKey={(record) =>
              `${record.idHocVien || record.idTaiKhoan || Math.random()}`
            }
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Tổng ${total} học viên`,
            }}
            className="mt-4"
          />
        )}
      </Card>
    </div>
  );
};

export default DanhSachHocVien;
