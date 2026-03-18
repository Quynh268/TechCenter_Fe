import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SaveOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  Card,
  Checkbox,
  Empty,
  message,
  Space,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { lopHocService } from "../../../../services/lopHoc/lopHocService";
import { diemDanhService } from "../../../../services/diemdanh/diemdanhService";
import { Interface } from "../../../../types";

const { Title, Text } = Typography;

interface DiemDanhState {
  [key: number]: boolean; // idHocVien -> có mặt (true) / vắng mặt (false)
}

const DiemDanh = () => {
  const navigate = useNavigate();
  const { idLop, idLHCT } = useParams<{ idLop: string; idLHCT?: string }>();
  const queryClient = useQueryClient();

  const [diemDanhState, setDiemDanhState] = useState<DiemDanhState>({});

  // Lấy danh sách học viên trong lớp
  const { data: hocVienListData, isLoading } = useQuery({
    queryKey: ["danhSachHocVienDiemDanh", idLop],
    queryFn: async () => {
      if (!idLop) {
        return [];
      }
      const res = await lopHocService.getDanhSachHocVienByIdLopHoc(
        Number(idLop)
      );
      return Array.isArray(res)
        ? res
        : ((res as any)?.data as Interface.HocVienResponse[]) || [];
    },
    enabled: !!idLop,
  });

  // Khởi tạo tất cả học viên là có mặt (true) mặc định khi có dữ liệu
  useEffect(() => {
    if (hocVienListData && hocVienListData.length > 0) {
      const initialState: DiemDanhState = {};
      hocVienListData.forEach((hv: Interface.HocVienResponse) => {
        if (hv.idHocVien) {
          initialState[hv.idHocVien] = true;
        }
      });
      setDiemDanhState(initialState);
    }
  }, [hocVienListData]);

  const hocVienList = (hocVienListData as Interface.HocVienResponse[]) || [];

  // Thống kê
  const tongSo = hocVienList.length;
  const coMat = Object.values(diemDanhState).filter((v) => v === true).length;
  const vangMat = tongSo - coMat;

  // Mutation để lưu điểm danh
  const saveDiemDanhMutation = useMutation({
    mutationFn: async (payload: {
      idLHCT: number;
      diemDanh: { idHocVien: number; coMat: boolean }[];
    }) => {
      // Lấy danh sách ID học viên có mặt
      const idHocVienCoMat = payload.diemDanh
        .filter((item) => item.coMat === true)
        .map((item) => item.idHocVien);

      // Gọi API bulk điểm danh cho tất cả học viên có mặt
      await diemDanhService.bulkMarkDiemDanh(payload.idLHCT, idHocVienCoMat);

      return { success: true };
    },
    onSuccess: () => {
      toast.success("Lưu điểm danh thành công!", {
        position: "top-right",
        autoClose: 3000,
      });
      queryClient.invalidateQueries({
        queryKey: ["danhSachHocVienDiemDanh", idLop],
      });
      // Có thể navigate về trang trước hoặc ở lại trang này
    },
    onError: (error: any) => {
      const errorMessage =
        error?.message || "Có lỗi xảy ra khi lưu điểm danh. Vui lòng thử lại!";
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });
      console.error("Lỗi khi lưu điểm danh:", error);
    },
  });

  const handleToggleDiemDanh = (idHocVien: number, checked: boolean) => {
    setDiemDanhState((prev) => ({
      ...prev,
      [idHocVien]: checked,
    }));
  };

  const handleSaveDiemDanh = () => {
    if (!idLHCT) {
      message.error("Không tìm thấy thông tin buổi học");
      return;
    }

    const diemDanhData = hocVienList
      .filter((hv) => hv.idHocVien)
      .map((hv) => ({
        idHocVien: hv.idHocVien!,
        coMat: diemDanhState[hv.idHocVien!] ?? true,
      }));

    saveDiemDanhMutation.mutate({
      idLHCT: Number(idLHCT),
      diemDanh: diemDanhData,
    });
  };

  const handleSelectAll = (checked: boolean) => {
    const newState: DiemDanhState = {};
    hocVienList.forEach((hv) => {
      if (hv.idHocVien) {
        newState[hv.idHocVien] = checked;
      }
    });
    setDiemDanhState(newState);
  };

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
        <div className="flex items-center gap-2">
          <UserOutlined className="text-gray-400" />
          <span className="font-medium text-gray-900">{text || "-"}</span>
        </div>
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
      title: "Điểm danh",
      key: "diemDanh",
      width: 200,
      align: "center" as const,
      render: (_: any, record: Interface.HocVienResponse) => {
        const idHocVien = record.idHocVien;
        if (!idHocVien) return null;

        const coMat = diemDanhState[idHocVien] ?? true;

        return (
          <Space>
            <Checkbox
              checked={coMat}
              onChange={(e) =>
                handleToggleDiemDanh(idHocVien, e.target.checked)
              }
            >
              <span className={coMat ? "text-green-600" : "text-red-600"}>
                {coMat ? "Có mặt" : "Vắng mặt"}
              </span>
            </Checkbox>
            {coMat ? (
              <CheckCircleOutlined className="text-green-500 text-lg" />
            ) : (
              <CloseCircleOutlined className="text-red-500 text-lg" />
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <ToastContainer />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Card className="mb-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                className="rounded-md"
              >
                Quay lại
              </Button>
              <div>
                <Title level={3} className="mb-1">
                  Điểm danh lớp học
                </Title>
                <Text type="secondary">
                  {dayjs().format("DD/MM/YYYY HH:mm")}
                </Text>
              </div>
            </div>
          </div>
        </Card>

        {/* Thống kê */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="shadow-sm">
            <Statistic
              title="Tổng số học viên"
              value={tongSo}
              prefix={<UserOutlined />}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
          <Card className="shadow-sm">
            <Statistic
              title="Có mặt"
              value={coMat}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
          <Card className="shadow-sm">
            <Statistic
              title="Vắng mặt"
              value={vangMat}
              prefix={<CloseCircleOutlined />}
              valueStyle={{ color: "#ff4d4f" }}
            />
          </Card>
        </div>

        {/* Danh sách học viên */}
        <Card className="shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Title level={4} className="mb-0">
              Danh sách học viên
            </Title>
            <Space>
              <Button
                size="small"
                onClick={() => handleSelectAll(true)}
                className="rounded-md"
              >
                Tất cả có mặt
              </Button>
              <Button
                size="small"
                onClick={() => handleSelectAll(false)}
                className="rounded-md"
              >
                Tất cả vắng mặt
              </Button>
            </Space>
          </div>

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
            <>
              <Table
                columns={columns}
                dataSource={hocVienList}
                rowKey={(record) =>
                  `${record.idHocVien || record.idTaiKhoan || Math.random()}`
                }
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  showTotal: (total) => `Tổng ${total} học viên`,
                }}
                className="mb-4"
              />
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button onClick={() => navigate(-1)} className="rounded-md">
                  Hủy
                </Button>
                <Button
                  type="primary"
                  icon={<SaveOutlined />}
                  onClick={handleSaveDiemDanh}
                  loading={saveDiemDanhMutation.isPending}
                  className="rounded-md"
                >
                  Lưu điểm danh
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default DiemDanh;
