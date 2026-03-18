import { Card, Col, Empty, Row, Spin, Typography } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { thongKeService } from "../../../services/thongke/thongkeService";
import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";
import { Interface } from "../../../types";

const { Title, Text } = Typography;

const COLORS = ["#22c55e", "#eab308", "#f97316"];

const Dashboard = () => {
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;

  const { data, isLoading } = useQuery<
    Interface.Response<Interface.ThongKeHocVienResponse>
  >({
    queryKey: ["thongKeHocVien", idHocVien],
    queryFn: async () => thongKeService.thongKeHocVien(idHocVien as number),
    enabled: !!idHocVien,
  });

  const diemTrungBinhTheoMon = data?.data.diemTrungBinhTheoMon || [];
  const diemTheoThoiGian = data?.data.diemTheoThoiGian || [];
  const tyLeChamDiem = data?.data.tyLeChamDiem;

  const pieData = tyLeChamDiem
    ? [
        { name: "Đã chấm", value: tyLeChamDiem.soBaiDaCham },
        { name: "Chờ chấm", value: tyLeChamDiem.soBaiChoCham },
      ]
    : [];

  return (
    <div className="space-y-6">
      <Title level={3}>Tổng quan kết quả học tập</Title>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Spin tip="Đang tải thống kê..." />
        </div>
      ) : !data ? (
        <Card>
          <Empty description="Chưa có dữ liệu thống kê." />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={12}>
            <Card title="Điểm trung bình theo môn">
              {diemTrungBinhTheoMon.length === 0 ? (
                <Empty description="Chưa có dữ liệu." />
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={diemTrungBinhTheoMon}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="tenKhoaHoc" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="diemTrungBinh"
                      name="Điểm TB"
                      fill="#3b82f6"
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={12}>
            <Card title="Xu hướng điểm theo thời gian">
              {diemTheoThoiGian.length === 0 ? (
                <Empty description="Chưa có dữ liệu." />
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart
                    data={diemTheoThoiGian.map(
                      (item: Interface.ThongKeDiemTheoThoiGian) => ({
                        ...item,
                        label: new Date(item.ngayThi).toLocaleString("vi-VN", {
                          day: "2-digit",
                          month: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        }),
                      })
                    )}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" tick={{ fontSize: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="diem"
                      name="Điểm"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card title="Tỷ lệ chấm điểm">
              {!tyLeChamDiem || pieData.every((item) => item.value === 0) ? (
                <Empty description="Chưa có dữ liệu." />
              ) : (
                <div className="flex flex-col items-center">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        label
                      >
                        {pieData.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-emerald-500" />
                      <Text>Đã chấm: {tyLeChamDiem.soBaiDaCham}</Text>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <Text>Chờ chấm: {tyLeChamDiem.soBaiChoCham}</Text>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={16}>
            <Card title="Tổng quan">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-blue-50">
                  <Text type="secondary" className="block">
                    Số môn đã thi
                  </Text>
                  <Title level={3}>
                    {diemTrungBinhTheoMon.length.toString()}
                  </Title>
                </div>
                <div className="p-4 rounded-lg bg-emerald-50">
                  <Text type="secondary" className="block">
                    Tổng số bài thi
                  </Text>
                  <Title level={3}>
                    {(data?.data.diemTheoThoiGian.length || 0).toString()}
                  </Title>
                </div>
                <div className="p-4 rounded-lg bg-amber-50">
                  <Text type="secondary" className="block">
                    Bài đã chấm
                  </Text>
                  <Title level={3}>
                    {tyLeChamDiem?.soBaiDaCham?.toString() || "0"}
                  </Title>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Dashboard;
