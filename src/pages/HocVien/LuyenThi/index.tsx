import { useState } from "react";
import {
  Card,
  Button,
  Tag,
  Space,
  Input,
  Select,
  Statistic,
  Row,
  Col,
  Empty,
  Progress,
  Divider,
} from "antd";
import {
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  PlayCircleOutlined,
  SearchOutlined,
  TrophyOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Search } = Input;
const { Option } = Select;

// Interface cho đề thi
interface DeThi {
  idDeThi: string;
  tenDeThi: string;
  moTa?: string;
  soCau: number;
  thoiGian: number; // phút
  idKhoaHoc?: string;
  tenKhoaHoc?: string;
  capDo: "Cơ bản" | "Trung cấp" | "Nâng cao";
  trangThai: "Chưa làm" | "Đang làm" | "Đã làm";
  diemSo?: number;
  soLanLam?: number;
  ngayLamGanNhat?: string;
  thoiGianConLai?: number; // phút (cho đề đang làm)
}

// Mock data cho đề thi
const MOCK_DE_THI: DeThi[] = [
  {
    idDeThi: "DT001",
    tenDeThi: "Đề thi cuối kỳ - ReactJS cơ bản",
    moTa: "Kiểm tra kiến thức về ReactJS, JSX, State, Props",
    soCau: 50,
    thoiGian: 90,
    idKhoaHoc: "KH001",
    tenKhoaHoc: "Lập trình Web với ReactJS và Node.js",
    capDo: "Cơ bản",
    trangThai: "Đã làm",
    diemSo: 85,
    soLanLam: 2,
    ngayLamGanNhat: new Date(2024, 0, 15).toISOString(),
  },
  {
    idDeThi: "DT002",
    tenDeThi: "Đề luyện tập - Python Data Science",
    moTa: "Luyện tập với NumPy, Pandas, Matplotlib",
    soCau: 40,
    thoiGian: 60,
    idKhoaHoc: "KH002",
    tenKhoaHoc: "Python cho Data Science và Machine Learning",
    capDo: "Trung cấp",
    trangThai: "Đang làm",
    diemSo: undefined,
    soLanLam: 1,
    thoiGianConLai: 35,
  },
  {
    idDeThi: "DT003",
    tenDeThi: "Đề thi giữa kỳ - UI/UX Design",
    moTa: "Kiến thức về nguyên lý thiết kế, Figma",
    soCau: 30,
    thoiGian: 45,
    idKhoaHoc: "KH003",
    tenKhoaHoc: "Thiết kế UI/UX với Figma",
    capDo: "Cơ bản",
    trangThai: "Chưa làm",
  },
  {
    idDeThi: "DT004",
    tenDeThi: "Đề luyện tập nâng cao - Docker",
    moTa: "Docker, Docker Compose, Kubernetes",
    soCau: 60,
    thoiGian: 120,
    idKhoaHoc: "KH004",
    tenKhoaHoc: "DevOps với Docker và Kubernetes",
    capDo: "Nâng cao",
    trangThai: "Chưa làm",
  },
  {
    idDeThi: "DT005",
    tenDeThi: "Đề thi cuối kỳ - Spring Boot",
    moTa: "REST API, Spring Security, JPA",
    soCau: 50,
    thoiGian: 90,
    idKhoaHoc: "KH005",
    tenKhoaHoc: "Java Spring Boot - Backend Development",
    capDo: "Trung cấp",
    trangThai: "Đã làm",
    diemSo: 92,
    soLanLam: 1,
    ngayLamGanNhat: new Date(2024, 0, 20).toISOString(),
  },
  {
    idDeThi: "DT006",
    tenDeThi: "Đề luyện tập - JavaScript ES6+",
    moTa: "Arrow functions, Promises, Async/Await, Destructuring",
    soCau: 35,
    thoiGian: 50,
    idKhoaHoc: "KH006",
    tenKhoaHoc: "JavaScript ES6+ và TypeScript",
    capDo: "Cơ bản",
    trangThai: "Đã làm",
    diemSo: 78,
    soLanLam: 3,
    ngayLamGanNhat: new Date(2024, 0, 18).toISOString(),
  },
];

const LuyenThi = () => {
  const navigate = useNavigate();
  const [deThiList] = useState<DeThi[]>(MOCK_DE_THI);
  const [searchText, setSearchText] = useState("");
  const [filterTrangThai, setFilterTrangThai] = useState<string>("all");
  const [filterCapDo, setFilterCapDo] = useState<string>("all");
  const [filterKhoaHoc, setFilterKhoaHoc] = useState<string>("all");

  // Thống kê
  const tongDeThi = deThiList.length;
  const daLam = deThiList.filter((d) => d.trangThai === "Đã làm").length;
  const chuaLam = deThiList.filter((d) => d.trangThai === "Chưa làm").length;
  const diemTrungBinh =
    deThiList
      .filter((d) => d.diemSo !== undefined)
      .reduce((sum, d) => sum + (d.diemSo || 0), 0) /
      deThiList.filter((d) => d.diemSo !== undefined).length || 0;

  // Filter danh sách
  const filteredDeThi = deThiList.filter((deThi) => {
    const matchSearch =
      searchText === "" ||
      deThi.tenDeThi.toLowerCase().includes(searchText.toLowerCase()) ||
      deThi.tenKhoaHoc?.toLowerCase().includes(searchText.toLowerCase());
    const matchTrangThai =
      filterTrangThai === "all" || deThi.trangThai === filterTrangThai;
    const matchCapDo = filterCapDo === "all" || deThi.capDo === filterCapDo;
    const matchKhoaHoc =
      filterKhoaHoc === "all" || deThi.idKhoaHoc === filterKhoaHoc;

    return matchSearch && matchTrangThai && matchCapDo && matchKhoaHoc;
  });

  const getTrangThaiColor = (trangThai: string) => {
    switch (trangThai) {
      case "Đã làm":
        return "green";
      case "Đang làm":
        return "blue";
      case "Chưa làm":
        return "default";
      default:
        return "default";
    }
  };

  const getCapDoColor = (capDo: string) => {
    switch (capDo) {
      case "Cơ bản":
        return "green";
      case "Trung cấp":
        return "blue";
      case "Nâng cao":
        return "red";
      default:
        return "default";
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours} giờ ${mins} phút`;
    }
    return `${mins} phút`;
  };

  const uniqueKhoaHoc = Array.from(
    new Set(deThiList.map((d) => d.idKhoaHoc).filter(Boolean))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Luyện thi</h1>
        <p className="text-gray-600">
          Luyện tập với các đề thi và kiểm tra kiến thức của bạn
        </p>
      </div>

      {/* Statistics */}
      <Row gutter={16}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Tổng đề thi"
              value={tongDeThi}
              prefix={<FileTextOutlined className="text-blue-600" />}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Đã làm"
              value={daLam}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Chưa làm"
              value={chuaLam}
              prefix={<ClockCircleOutlined className="text-orange-600" />}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Điểm trung bình"
              value={diemTrungBinh.toFixed(1)}
              suffix="/ 100"
              prefix={<TrophyOutlined className="text-yellow-600" />}
              valueStyle={{ color: "#faad14" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card className="shadow-sm">
        <Space direction="vertical" className="w-full" size="middle">
          <Search
            placeholder="Tìm kiếm đề thi hoặc khóa học..."
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={(value) => setSearchText(value)}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space wrap>
            <Select
              placeholder="Trạng thái"
              style={{ width: 150 }}
              value={filterTrangThai}
              onChange={setFilterTrangThai}
            >
              <Option value="all">Tất cả</Option>
              <Option value="Chưa làm">Chưa làm</Option>
              <Option value="Đang làm">Đang làm</Option>
              <Option value="Đã làm">Đã làm</Option>
            </Select>
            <Select
              placeholder="Cấp độ"
              style={{ width: 150 }}
              value={filterCapDo}
              onChange={setFilterCapDo}
            >
              <Option value="all">Tất cả</Option>
              <Option value="Cơ bản">Cơ bản</Option>
              <Option value="Trung cấp">Trung cấp</Option>
              <Option value="Nâng cao">Nâng cao</Option>
            </Select>
            <Select
              placeholder="Khóa học"
              style={{ width: 200 }}
              value={filterKhoaHoc}
              onChange={setFilterKhoaHoc}
            >
              <Option value="all">Tất cả khóa học</Option>
              {uniqueKhoaHoc.map((idKH) => {
                const khoaHoc = deThiList.find((d) => d.idKhoaHoc === idKH);
                return (
                  <Option key={idKH} value={idKH}>
                    {khoaHoc?.tenKhoaHoc}
                  </Option>
                );
              })}
            </Select>
          </Space>
        </Space>
      </Card>

      {/* List of Exams */}
      {filteredDeThi.length === 0 ? (
        <Card>
          <Empty
            description="Không tìm thấy đề thi nào"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDeThi.map((deThi) => (
            <Card
              key={deThi.idDeThi}
              hoverable
              className="shadow-md hover:shadow-lg transition-all duration-300"
              actions={[
                deThi.trangThai === "Chưa làm" ? (
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    block
                    onClick={() =>
                      navigate(`/hocvien/luyenthi/${deThi.idDeThi}`)
                    }
                  >
                    Bắt đầu làm
                  </Button>
                ) : deThi.trangThai === "Đang làm" ? (
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    block
                    onClick={() =>
                      navigate(`/hocvien/luyenthi/${deThi.idDeThi}`)
                    }
                  >
                    Tiếp tục làm
                  </Button>
                ) : (
                  <Button
                    icon={<BarChartOutlined />}
                    block
                    onClick={() =>
                      navigate(`/hocvien/luyenthi/${deThi.idDeThi}/ketqua`)
                    }
                  >
                    Xem kết quả
                  </Button>
                ),
                deThi.trangThai === "Đã làm" && (
                  <Button
                    block
                    onClick={() =>
                      navigate(`/hocvien/luyenthi/${deThi.idDeThi}`)
                    }
                  >
                    Làm lại
                  </Button>
                ),
              ].filter(Boolean)}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {deThi.tenDeThi}
                    </h3>
                    {deThi.moTa && (
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                        {deThi.moTa}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Tag color={getTrangThaiColor(deThi.trangThai)}>
                    {deThi.trangThai}
                  </Tag>
                  <Tag color={getCapDoColor(deThi.capDo)}>{deThi.capDo}</Tag>
                </div>

                <Divider className="my-3" />

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 flex items-center gap-1">
                      <FileTextOutlined />
                      Số câu:
                    </span>
                    <span className="font-semibold">{deThi.soCau} câu</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 flex items-center gap-1">
                      <ClockCircleOutlined />
                      Thời gian:
                    </span>
                    <span className="font-semibold">
                      {formatTime(deThi.thoiGian)}
                    </span>
                  </div>
                  {deThi.tenKhoaHoc && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Khóa học:</span>
                      <span className="font-semibold text-blue-600 truncate ml-2 max-w-[150px]">
                        {deThi.tenKhoaHoc}
                      </span>
                    </div>
                  )}
                </div>

                {deThi.trangThai === "Đang làm" && deThi.thoiGianConLai && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-blue-700 font-medium">
                        Thời gian còn lại:
                      </span>
                      <span className="text-blue-900 font-bold">
                        {formatTime(deThi.thoiGianConLai)}
                      </span>
                    </div>
                    <Progress
                      percent={
                        ((deThi.thoiGian - deThi.thoiGianConLai) /
                          deThi.thoiGian) *
                        100
                      }
                      size="small"
                      showInfo={false}
                      strokeColor="#1890ff"
                    />
                  </div>
                )}

                {deThi.trangThai === "Đã làm" && (
                  <div className="space-y-2">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-green-700 font-medium">
                          Điểm số:
                        </span>
                        <span className="text-2xl font-bold text-green-600">
                          {deThi.diemSo}/100
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>Số lần làm: {deThi.soLanLam || 1}</span>
                      {deThi.ngayLamGanNhat && (
                        <span>
                          Làm lần cuối: {formatDate(deThi.ngayLamGanNhat)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default LuyenThi;
