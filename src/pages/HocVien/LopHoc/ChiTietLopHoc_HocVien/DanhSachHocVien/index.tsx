import { Card, Empty, Table, Tag, Typography } from "antd";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { lopHocService } from "../../../../../services/lopHoc/lopHocService";
import { Interface } from "../../../../../types";

const { Title, Text } = Typography;

const DanhSachHocVien = () => {
  const { idLopHoc } = useParams<{ idLopHoc: string }>();
  const lopId = Number(idLopHoc);

  const { data, isLoading, isError } = useQuery<
    Interface.HocVienResponse[] | undefined
  >({
    queryKey: ["hocVienLopHoc", lopId],
    enabled: !!lopId,
    queryFn: async () => {
      if (!lopId) return [];
      const res = await lopHocService.getDanhSachHocVienByIdLopHoc(lopId);
      return (res as any)?.data ?? res;
    },
  });

  const list = data || [];

  const columns = [
    {
      title: "Họ tên",
      dataIndex: "hoTenHv",
      key: "hoTenHv",
      render: (val: string) => val || "Chưa cập nhật",
    },
    {
      title: "Giới tính",
      dataIndex: "gioiTinhHv",
      key: "gioiTinhHv",
      render: (val: string) =>
        val ? (
          <Tag color={val === "Nam" ? "blue" : "magenta"}>{val}</Tag>
        ) : (
          <Tag>--</Tag>
        ),
      width: 120,
    },
    {
      title: "Ngày sinh",
      dataIndex: "ngaySinhHv",
      key: "ngaySinhHv",
      render: (val: string | null) =>
        val ? new Date(val).toLocaleDateString("vi-VN") : "--",
      width: 160,
    },
    {
      title: "Địa chỉ",
      dataIndex: "diaChiHv",
      key: "diaChiHv",
      render: (val: string | null) => val || "--",
    },
  ];

  return (
    <div className="min-h-[60vh] flex flex-col gap-4">
      <div>
        <Title level={3} className="!mb-1">
          Danh sách học viên
        </Title>
        <Text type="secondary">
          Thông tin học viên của lớp {idLopHoc || ""}
        </Text>
      </div>

      <Card bodyStyle={{ padding: 16 }}>
        {isError ? (
          <Text type="danger">
            Không tải được danh sách học viên. Vui lòng thử lại sau.
          </Text>
        ) : list.length === 0 && !isLoading ? (
          <Empty description="Chưa có học viên trong lớp" />
        ) : (
          <Table
            loading={isLoading}
            dataSource={list}
            columns={columns}
            rowKey={(record: Interface.HocVienResponse, idx) =>
              `${record.idHocVien ?? record.idTaiKhoan ?? idx}`
            }
            pagination={false}
          />
        )}
      </Card>
    </div>
  );
};

export default DanhSachHocVien;
