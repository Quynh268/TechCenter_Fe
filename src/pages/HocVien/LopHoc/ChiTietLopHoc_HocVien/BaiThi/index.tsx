import {
  Button,
  Card,
  Empty,
  Input,
  Modal,
  Select,
  Skeleton,
  Tag,
  Typography,
} from "antd";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { baiThiService } from "../../../../../services/baiThi/baiThiService";
import { Interface } from "../../../../../types";
import { useInfoNguoiDung } from "../../../../../hooks/useInfoNguoiDung";

const { Title, Text } = Typography;

const getStatus = (item: Interface.LoaiBaiThiLopHocByHocVien) => {
  // Nếu đã thi thì luôn ưu tiên trạng thái này, không cho vào làm lại
  if (item.daThi) {
    return {
      label: "Đã thi",
      color: "default",
      highlight: false,
      canStart: false,
    };
  }

  // Nếu hệ thống không cho phép thi (ví dụ bị khóa, chưa mở) thì chặn luôn
  if (!item.choPhepThi) {
    return {
      label: "Không được phép thi",
      color: "default",
      highlight: false,
      canStart: false,
    };
  }

  const now = Date.now();
  const startTime = item.ngayBatDau ? new Date(item.ngayBatDau).getTime() : NaN;
  const endTime = item.ngayKetThuc ? new Date(item.ngayKetThuc).getTime() : NaN;

  if (Number.isNaN(startTime) || Number.isNaN(endTime)) {
    return {
      label: "Chưa có lịch thi",
      color: "default",
      highlight: false,
      canStart: false,
    };
  }

  const toStartHours = (startTime - now) / (1000 * 60 * 60);
  const toEndHours = (endTime - now) / (1000 * 60 * 60);

  // Đã kết thúc
  if (toEndHours <= 0) {
    return {
      label: "Đã kết thúc",
      color: "default",
      highlight: false,
      canStart: false,
    };
  }

  // Đang diễn ra
  if (toStartHours <= 0 && toEndHours > 0) {
    // Nếu còn < 24h là sắp hết hạn -> nhấn mạnh
    const highlight = toEndHours <= 24;
    return {
      label: highlight ? "Sắp hết hạn - Đang diễn ra" : "Đang diễn ra",
      color: highlight ? "red" : "green",
      highlight,
      canStart: true,
    };
  }

  // Chưa diễn ra
  if (toStartHours <= 24) {
    return {
      label: "Sắp bắt đầu",
      color: "orange",
      highlight: true,
      canStart: false,
    };
  }

  return {
    label: "Còn nhiều thời gian",
    color: "blue",
    highlight: false,
    canStart: false,
  };
};

const BaiThi = () => {
  const { idLopHoc } = useParams<{ idLopHoc: string }>();
  const navigate = useNavigate();
  const lopId = Number(idLopHoc);
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [selectedExam, setSelectedExam] =
    useState<Interface.LoaiBaiThiLopHocByHocVien | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const { data, isLoading, isError } = useQuery<
    Interface.LoaiBaiThiLopHocByHocVien[] | undefined
  >({
    queryKey: ["loaiBaiThiLopHoc", lopId, idHocVien],
    enabled: !!lopId && !!idHocVien,
    queryFn: async () => {
      if (!lopId || !idHocVien) return [];
      const res = await baiThiService.getLoaiBaiThiLopHoc(lopId, idHocVien);
      return (res.data as Interface.LoaiBaiThiLopHocByHocVien[]) || [];
    },
  });

  const list = useMemo(() => data || [], [data]);

  const filteredList = useMemo(() => {
    return list.filter((item) => {
      const status = getStatus(item);

      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "canStart" && status.canStart) ||
        (statusFilter === "highlight" && status.highlight);

      const matchSearch =
        !search.trim() ||
        item.tieude.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.tenKhoaHoc.toLowerCase().includes(search.trim().toLowerCase());

      return matchStatus && matchSearch;
    });
  }, [list, statusFilter, search]);

  const handleOpenConfirm = (exam: Interface.LoaiBaiThiLopHocByHocVien) => {
    setSelectedExam(exam);
    setIsConfirmOpen(true);
  };

  const handleCancelConfirm = () => {
    setIsConfirmOpen(false);
    setSelectedExam(null);
  };

  const handleConfirmStart = () => {
    if (!selectedExam) return;

    navigate(`/lam-bai/${selectedExam.idBaithi}`);

    setIsConfirmOpen(false);
  };

  return (
    <div className="min-h-[60vh] flex flex-col gap-6  px-4 py-5 md:px-6 md:py-6 rounded-lg">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <Title level={3}>Bài thi của lớp</Title>
          <Text type="secondary">
            Danh sách các bài thi / bài kiểm tra của lớp này.
          </Text>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 md:gap-3 w-full md:w-auto">
          <Input
            allowClear
            placeholder="Tìm theo tên bài thi / khóa học"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            className="min-w-[180px]"
            options={[
              { label: "Tất cả", value: "all" },
              { label: "Có thể làm ngay", value: "canStart" },
              { label: "Sắp đến hạn / nổi bật", value: "highlight" },
            ]}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Card key={idx}>
              <Skeleton active />
            </Card>
          ))}
        </div>
      ) : isError ? (
        <Card>
          <Text type="danger">
            Không tải được danh sách bài thi. Vui lòng thử lại sau.
          </Text>
        </Card>
      ) : filteredList.length === 0 ? (
        <Empty description="Chưa có bài thi nào cho lớp này" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredList.map((item) => {
            const status = getStatus(item);

            const startText = item.ngayBatDau
              ? new Date(item.ngayBatDau).toLocaleString("vi-VN")
              : "-";
            const endText = item.ngayKetThuc
              ? new Date(item.ngayKetThuc).toLocaleString("vi-VN")
              : "-";

            return (
              <Card
                key={item.idBaithi}
                hoverable
                className={`overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200 border border-slate-100 ${
                  status.highlight ? "ring-2 ring-red-400/60" : ""
                }`}
                bodyStyle={{ padding: 20 }}
              >
                <div className="flex flex-col gap-3 h-full justify-between">
                  <div>
                    <div
                      className={`rounded-md px-3 py-2 text-white text-xs font-semibold mb-2 inline-block ${
                        status.highlight
                          ? "bg-gradient-to-r from-red-500 to-orange-500"
                          : status.color === "green"
                          ? "bg-gradient-to-r from-emerald-500 to-green-600"
                          : "bg-gradient-to-r from-blue-500 to-indigo-500"
                      }`}
                    >
                      {status.label}
                    </div>

                    <Title level={5} className="mb-1">
                      {item.tieude}
                    </Title>
                    <Text strong className="block mb-2 text-blue-600">
                      {item.tenKhoaHoc}
                    </Text>

                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Tag color="blue">{item.thoiluong} phút</Tag>
                      {item.mota && (
                        <Tag color="default" title={item.mota}>
                          {item.mota.length > 20
                            ? `${item.mota.substring(0, 20)}...`
                            : item.mota}
                        </Tag>
                      )}
                    </div>

                    <div className="flex flex-col gap-1 text-xs text-gray-500 mt-1">
                      <span>Thời gian bắt đầu: {startText}</span>
                      <span>Thời gian kết thúc: {endText}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-end">
                    {status.canStart && (
                      <Button
                        type="primary"
                        shape="round"
                        onClick={() => handleOpenConfirm(item)}
                      >
                        Vào làm bài
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={isConfirmOpen}
        onCancel={handleCancelConfirm}
        footer={null}
        centered
        title={null}
        bodyStyle={{ padding: 24 }}
      >
        {selectedExam && (
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <Title level={4} className="mb-0">
                Xác nhận bắt đầu làm bài
              </Title>
              <Text type="secondary" className="text-sm">
                Hãy kiểm tra kỹ thông tin trước khi bạn bắt đầu.
              </Text>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 px-4 py-3 space-y-2">
              <div>
                <Text strong className="text-base">
                  {selectedExam.tieude}
                </Text>
                <div className="text-xs text-gray-500">
                  {selectedExam.tenKhoaHoc}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-medium text-gray-700">Thời lượng:</span>
                <Tag color="processing" className="text-sm px-3 py-1">
                  <span className="font-semibold text-blue-700">
                    {selectedExam.thoiluong} phút
                  </span>
                </Tag>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
              <div className="font-semibold mb-1">
                Lưu ý quan trọng – Bài thi chỉ làm được 1 lần
              </div>
              <div>
                Bài thi{" "}
                <Text strong className="text-red-700">
                  chỉ được làm một lần duy nhất.
                </Text>{" "}
                Vui lòng đảm bảo kết nối ổn định và chuẩn bị đầy đủ trước khi
                bắt đầu.
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button onClick={handleCancelConfirm}>Hủy</Button>
              <Button type="primary" danger onClick={handleConfirmStart}>
                Bắt đầu làm bài
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BaiThi;
