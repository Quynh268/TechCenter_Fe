import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useMemo } from "react";
import {
  Card,
  Table,
  Tag,
  Empty,
  Spin,
  Typography,
  Descriptions,
  Button,
  Input,
  Select,
  Space,
} from "antd";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileDoneOutlined,
  EditOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { ketQuaThiService } from "../../../../../services/ketQuaThi/ketQuaThiService";
import { useInfoNguoiDungGiaoVien } from "../../../../../hooks/useInfoNguoiDungGiaoVien";
import { Interface } from "../../../../../types";

const { Title, Text } = Typography;

const BaiThiHocVien = () => {
  const { idLopHoc } = useParams<{ idLopHoc: string }>();
  const navigate = useNavigate();
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien = infoNguoiDung?.idGiaoVien || infoNguoiDung?.id;
  const [searchTenHocVien, setSearchTenHocVien] = useState<string>("");
  const [filterBaiThi, setFilterBaiThi] = useState<number | undefined>(
    undefined
  );

  // Lấy kết quả thi của học viên theo giáo viên
  const { data: ketQuaThiResponse, isLoading: isLoadingKetQua } = useQuery({
    queryKey: ["ketQuaChoGiaoVien", idGiaoVien, idLopHoc],
    queryFn: async () => {
      if (!idGiaoVien) return [];
      const res = await ketQuaThiService.getKetQuaChoGiaoVien(idGiaoVien);
      const data = (res as any)?.data?.data || res?.data || [];
      // Lọc theo idLop nếu có idLopHoc
      if (idLopHoc) {
        return (data as Interface.KetQuaChoGiaoVien[]).filter(
          (item) => item.idLop === Number(idLopHoc)
        );
      }
      return data as Interface.KetQuaChoGiaoVien[];
    },
    enabled: !!idGiaoVien,
  });

  const ketQuaThiList =
    (ketQuaThiResponse as Interface.KetQuaChoGiaoVien[]) || [];

  // Lấy danh sách bài thi duy nhất để hiển thị trong filter
  const uniqueBaiThiOptions = useMemo(() => {
    const baiThiSet = new Map<number, { idBaithi: number; tieude: string }>();
    ketQuaThiList.forEach((item) => {
      if (!baiThiSet.has(item.idBaithi)) {
        baiThiSet.set(item.idBaithi, {
          idBaithi: item.idBaithi,
          tieude: item.tieude,
        });
      }
    });
    return Array.from(baiThiSet.values());
  }, [ketQuaThiList]);

  // Filter và search data
  const filteredData = useMemo(() => {
    let filtered = [...ketQuaThiList];

    // Filter theo bài thi
    if (filterBaiThi !== undefined) {
      filtered = filtered.filter((item) => item.idBaithi === filterBaiThi);
    }

    // Search theo tên học viên
    if (searchTenHocVien.trim()) {
      const searchLower = searchTenHocVien.toLowerCase().trim();
      filtered = filtered.filter((item) =>
        item.tenHocVien?.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [ketQuaThiList, filterBaiThi, searchTenHocVien]);

  const formatDate = (date: string | Date | null) => {
    if (!date) return "Chưa có";
    try {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      return `${day}/${month}/${year} ${hours}:${minutes}`;
    } catch {
      return "Chưa có";
    }
  };

  const getTrangThaiTag = (trangThai: string) => {
    switch (trangThai?.toUpperCase()) {
      case "DA_NOP":
      case "DANOP":
        return (
          <Tag color="success" icon={<CheckCircleOutlined />}>
            Đã nộp
          </Tag>
        );
      case "DANG_LAM":
      case "DANGLAM":
        return (
          <Tag color="processing" icon={<ClockCircleOutlined />}>
            Đang làm
          </Tag>
        );
      default:
        return (
          <Tag color="default" icon={<ClockCircleOutlined />}>
            {trangThai || "Chưa xác định"}
          </Tag>
        );
    }
  };

  const getTrangThaiChamTag = (trangThaiCham: string) => {
    switch (trangThaiCham?.toUpperCase()) {
      case "DA_CHAM":
      case "DACHAM":
        return (
          <Tag color="success" icon={<FileDoneOutlined />}>
            Đã chấm
          </Tag>
        );
      case "CHO_CHAM":
      case "CHOCHAM":
        return (
          <Tag color="warning" icon={<ClockCircleOutlined />}>
            Chờ chấm
          </Tag>
        );
      default:
        return <Tag color="default">{trangThaiCham || "Chưa xác định"}</Tag>;
    }
  };

  const isDaCham = (trangThaiCham: string) => {
    const upperCase = trangThaiCham?.toUpperCase();
    return upperCase === "DA_CHAM" || upperCase === "DACHAM";
  };

  const handleChamDiem = (record: Interface.KetQuaChoGiaoVien) => {
    if (!idLopHoc) return;
    navigate(
      `/giaovien/lop-hoc-chi-tiet/${idLopHoc}/ket-qua-thi/${record.idKetqua}`,
      {
        state: { ketQua: record },
      }
    );
  };

  const columns = [
    {
      title: "STT",
      key: "stt",
      width: 70,
      align: "center" as const,
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: "Tên học viên",
      dataIndex: "tenHocVien",
      key: "tenHocVien",
      render: (text: string) => (
        <span className="font-medium text-gray-900">{text || "-"}</span>
      ),
    },
    {
      title: "Tên bài thi",
      dataIndex: "tieude",
      key: "tieude",
      render: (text: string) => (
        <span className="font-medium text-blue-600">{text || "-"}</span>
      ),
    },
    {
      title: "Khóa học",
      dataIndex: "tenKhoaHoc",
      key: "tenKhoaHoc",
      width: 200,
      render: (text: string) => (
        <span className="text-gray-700">{text || "-"}</span>
      ),
    },
    {
      title: "Điểm",
      dataIndex: "tongdiem",
      key: "tongdiem",
      width: 100,
      align: "center" as const,
      render: (diem: number) => (
        <span className="font-semibold text-lg text-blue-600">
          {diem !== null && diem !== undefined ? diem.toFixed(1) : "0.0"}
        </span>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "trangthai",
      key: "trangthai",
      width: 130,
      render: (trangThai: string) => getTrangThaiTag(trangThai),
    },
    {
      title: "Trạng thái chấm",
      dataIndex: "trangthaiCham",
      key: "trangthaiCham",
      width: 130,
      render: (trangThaiCham: string) => getTrangThaiChamTag(trangThaiCham),
    },
    {
      title: "Ngày thi",
      dataIndex: "ngaythi",
      key: "ngaythi",
      width: 180,
      render: (date: string | null) => formatDate(date),
    },
    {
      title: "Lần thi",
      dataIndex: "lanThi",
      key: "lanThi",
      width: 100,
      align: "center" as const,
      render: (lanThi: number) => <Tag color="blue">Lần {lanThi || 1}</Tag>,
    },
    {
      title: "Hành động",
      key: "action",
      width: 120,
      align: "center" as const,
      fixed: "right" as const,
      render: (_: any, record: Interface.KetQuaChoGiaoVien) => {
        const daCham = isDaCham(record.trangthaiCham);
        return (
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleChamDiem(record)}
            disabled={daCham}
            size="small"
          >
            Chấm điểm
          </Button>
        );
      },
    },
  ];

  if (isLoadingKetQua) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spin size="large" tip="Đang tải kết quả thi..." />
      </div>
    );
  }

  // Đếm số học viên và bài thi duy nhất từ filtered data
  const uniqueHocVien = new Set(filteredData.map((item) => item.idHocvien));
  const uniqueBaiThi = new Set(filteredData.map((item) => item.idBaithi));

  return (
    <div className="min-h-[60vh] flex flex-col gap-6 p-6">
      <div>
        <Title level={3} className="mb-2">
          Kết quả thi học viên
        </Title>
        <Text type="secondary">
          Quản lý và theo dõi kết quả thi của học viên trong lớp học
        </Text>
      </div>

      {ketQuaThiList.length === 0 ? (
        <Card>
          <Empty
            description="Chưa có kết quả thi nào trong lớp học này"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </Card>
      ) : (
        <>
          <Card className="shadow-sm">
            <Space
              direction="vertical"
              size="middle"
              style={{ width: "100%", marginBottom: 16 }}
            >
              <Space wrap>
                <Input
                  placeholder="Tìm kiếm theo tên học viên..."
                  prefix={<SearchOutlined />}
                  value={searchTenHocVien}
                  onChange={(e) => setSearchTenHocVien(e.target.value)}
                  allowClear
                  style={{ width: 300 }}
                />
                <Select
                  placeholder="Lọc theo bài thi"
                  value={filterBaiThi}
                  onChange={setFilterBaiThi}
                  allowClear
                  style={{ width: 250 }}
                  showSearch
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={uniqueBaiThiOptions.map((baiThi) => ({
                    label: baiThi.tieude,
                    value: baiThi.idBaithi,
                  }))}
                />
              </Space>
            </Space>
            <Table
              columns={columns}
              dataSource={filteredData}
              rowKey={(record) =>
                `${record.idKetqua}-${record.idHocvien}-${record.idBaithi}`
              }
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} trên ${total} kết quả`,
              }}
              scroll={{ x: "max-content" }}
            />
          </Card>

          <Card title="Thống kê" className="shadow-sm">
            <Descriptions column={3} bordered>
              <Descriptions.Item label="Tổng số học viên">
                <span className="font-semibold text-blue-600">
                  {uniqueHocVien.size}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="Tổng số bài thi">
                <span className="font-semibold text-blue-600">
                  {uniqueBaiThi.size}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="Tổng số kết quả">
                <span className="font-semibold text-blue-600">
                  {filteredData.length} / {ketQuaThiList.length}
                </span>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </>
      )}
    </div>
  );
};

export default BaiThiHocVien;
