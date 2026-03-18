import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Empty, Spin, Table, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";
import { ketQuaThiService } from "../../../services/ketQuaThi/ketQuaThiService";
import { Interface } from "../../../types";

const { Title, Text } = Typography;

const KetQuaThi = () => {
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;

  const { data, isLoading } = useQuery({
    queryKey: ["ketQuaDaChamByHocVien", idHocVien],
    enabled: !!idHocVien,
    queryFn: async () => {
      if (!idHocVien) return [];
      const res = await ketQuaThiService.getKetQuaDaChamByHocVien(idHocVien);
      const raw = (res as any)?.data?.data || (res as any)?.data || [];
      return (raw as Interface.KetQuaDaChamByHocVien[]) || [];
    },
  });

  const allResults = useMemo(() => data || [], [data]);

  const columns: ColumnsType<Interface.KetQuaDaChamByHocVien> = [
    {
      title: "STT",
      key: "stt",
      width: 60,
      align: "center",
      render: (_value, _record, index) => index + 1,
    },
    {
      title: "Khóa học",
      dataIndex: "tenKhoaHoc",
      key: "tenKhoaHoc",
      width: 260,
      render: (text: string) => (
        <span className="font-medium text-gray-900">{text}</span>
      ),
    },
    {
      title: "Kết quả các bài thi",
      dataIndex: "ketQuas",
      key: "ketQuas",
      render: (ketQuas: Interface.KetQuaDaChamItem[]) => {
        if (!ketQuas || ketQuas.length === 0) {
          return <Text type="secondary">Chưa có kết quả thi.</Text>;
        }
        return (
          <div className="border border-gray-200 rounded-md overflow-hidden">
            <div className="grid grid-cols-[minmax(160px,2fr)_minmax(70px,auto)_minmax(90px,auto)_minmax(120px,auto)_minmax(150px,auto)] gap-2 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700">
              <span>Tên bài thi</span>
              <span className="text-center">Lần thi</span>
              <span className="text-center">Điểm</span>
              <span className="text-center">Trạng thái chấm</span>
              <span className="text-center">Ngày thi</span>
            </div>
            {ketQuas.map((kq) => (
              <div
                key={kq.idKetqua}
                className="grid grid-cols-[minmax(160px,2fr)_minmax(70px,auto)_minmax(90px,auto)_minmax(120px,auto)_minmax(150px,auto)] gap-2 px-3 py-1.5 text-sm items-center border-t"
              >
                <span className="text-blue-600 font-medium truncate">
                  {kq.tenBaiThi}
                </span>
                <div className="flex justify-center">
                  <Tag color="blue">Lần {kq.lanThi}</Tag>
                </div>
                <div className="flex justify-center">
                  <span className="font-semibold text-emerald-600">
                    {kq.tongDiem?.toFixed
                      ? kq.tongDiem.toFixed(1)
                      : kq.tongDiem}
                  </span>
                </div>
                <div className="flex justify-center">
                  <Tag
                    color={kq.trangThaiCham === "DA_CHAM" ? "green" : "gold"}
                  >
                    {kq.trangThaiCham === "DA_CHAM" ? "Đã chấm" : "Chờ chấm"}
                  </Tag>
                </div>
                <span className="text-xs text-gray-500 text-center">
                  {(() => {
                    try {
                      const d = new Date(kq.ngayThi);
                      if (Number.isNaN(d.getTime())) return "-";
                      return d.toLocaleString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      });
                    } catch {
                      return "-";
                    }
                  })()}
                </span>
              </div>
            ))}
          </div>
        );
      },
    },
  ];

  if (!idHocVien) {
    return (
      <div className="flex justify-center items-center py-20">
        <Text type="secondary">Không tìm thấy thông tin học viên.</Text>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spin size="large" tip="Đang tải kết quả thi..." />
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col gap-6 p-6">
      <div>
        <Title level={3} className="mb-1">
          Kết quả thi của tôi
        </Title>
        <Text type="secondary">
          Xem lại kết quả các bài thi đã được chấm điểm theo từng khóa học.
        </Text>
      </div>

      {allResults.length === 0 ? (
        <Card>
          <Empty description="Bạn chưa có kết quả thi nào đã được chấm." />
        </Card>
      ) : (
        <Card className="shadow-sm">
          <Table
            columns={columns}
            dataSource={allResults}
            rowKey={(record) => `${record.idKhoaHoc}-${record.tenKhoaHoc}`}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} trên ${total} kết quả`,
            }}
            scroll={{ x: "max-content" }}
          />
        </Card>
      )}
    </div>
  );
};

export default KetQuaThi;
