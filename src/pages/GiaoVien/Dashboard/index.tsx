import {
  BookOutlined,
  BarChartOutlined,
  PieChartOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Card, Col, Row, Spin, Typography, Empty } from "antd";
import { useInfoNguoiDungGiaoVien } from "../../../hooks/useInfoNguoiDungGiaoVien";
import { thongKeService } from "../../../services/thongke/thongkeService";
import { Interface } from "../../../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const Dashboard = () => {
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien =
    infoNguoiDung?.idGiaoVien ||
    infoNguoiDung?.id ||
    (infoNguoiDung as any)?.idTaikhoan;

  const { data, isLoading, isFetching } = useQuery<
    Interface.Response<Interface.ThongKeGiaoVienResponse>
  >({
    queryKey: ["thongKeGiaoVien", idGiaoVien],
    queryFn: () => thongKeService.thongKeGiaoVien(idGiaoVien as number),
    enabled: !!idGiaoVien,
  });

  const stats = data?.data;
  const diemTheoMon = stats?.diemTrungBinhTheoMon || [];
  const diemTheoBaiThi = stats?.diemTheoBaiThi || [];
  const tyLe = stats?.tyLeChamDiem;

  const barData = diemTheoMon.map((item) => ({
    tenKhoaHoc: item.tenKhoaHoc,
    diem: item.diemTrungBinh,
    soBaiThiDaCham: item.soBaiThiDaCham,
  }));

  const baiThiData = diemTheoBaiThi.map((item) => ({
    tenBaiThi: item.tenBaiThi,
    tenKhoaHoc: item.tenKhoaHoc,
    ngayThi: dayjs(item.ngayThiGanNhat).format("DD/MM"),
    diem: item.diemTrungBinh,
    soBaiDaCham: item.soBaiDaCham,
  }));

  const tileTongQuan = [
    {
      title: "Tổng bài kết quả",
      value: tyLe?.tongBaiKetQua || 0,
      icon: <BookOutlined />,
      color: "#1d4ed8",
    },
    {
      title: "Đã chấm",
      value: tyLe?.soBaiDaCham || 0,
      icon: <BarChartOutlined />,
      color: "#16a34a",
    },
    {
      title: "Chờ chấm",
      value: tyLe?.soBaiChoCham || 0,
      icon: <PieChartOutlined />,
      color: "#eab308",
    },
  ];

  return (
    <div className="px-2 py-4 lg:px-6 lg:py-6">
      <div className="max-w-full space-y-4">
        <div>
          <Title level={3} className="!mb-0">
            Xin chào, {infoNguoiDung?.hoTen || "Giáo viên"} 👋
          </Title>
          <Text type="secondary">Tổng quan kết quả chấm thi của bạn.</Text>
        </div>

        <Spin spinning={isLoading || isFetching || !idGiaoVien}>
          <Row gutter={[16, 16]} className="mb-2">
            {tileTongQuan.map((tile) => (
              <Col xs={24} sm={12} lg={8} key={tile.title}>
                <Card
                  bordered={false}
                  className="shadow-sm rounded-xl h-full"
                  style={{ borderTop: `4px solid ${tile.color}` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">{tile.title}</div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: tile.color }}
                      >
                        {tile.value}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor: `${tile.color}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: tile.color,
                        fontSize: 18,
                      }}
                    >
                      {tile.icon}
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} lg={14}>
              <Card
                title="Điểm trung bình theo môn"
                bordered={false}
                className="shadow-sm rounded-xl"
              >
                {barData.length === 0 ? (
                  <Empty description="Chưa có dữ liệu" />
                ) : (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="tenKhoaHoc" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="diem" name="Điểm TB" fill="#3b82f6" />
                      <Bar
                        dataKey="soBaiThiDaCham"
                        name="Số bài đã chấm"
                        fill="#22c55e"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Card>
            </Col>

            <Col xs={24} lg={10}>
              <Card
                title="Điểm theo bài thi"
                bordered={false}
                className="shadow-sm rounded-xl"
              >
                {baiThiData.length === 0 ? (
                  <Empty description="Chưa có dữ liệu" />
                ) : (
                  <div className="space-y-4">
                    {baiThiData.map((item) => (
                      <div
                        key={item.tenBaiThi}
                        className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-blue-100 hover:bg-blue-50/30 transition"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-800 truncate">
                            {item.tenBaiThi}
                          </div>
                          <div className="text-xs text-gray-500">
                            {item.tenKhoaHoc} • Thi gần nhất: {item.ngayThi}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-emerald-600">
                            {item.diem}
                          </div>
                          <div className="text-xs text-gray-500">
                            Đã chấm: {item.soBaiDaCham}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        </Spin>
      </div>
    </div>
  );
};

export default Dashboard;
