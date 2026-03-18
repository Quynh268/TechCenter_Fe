import { Interface } from "../../../types";

import {
  CheckCircleOutlined,
  UserOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { Card, Button, Tag, Typography, Divider } from "antd";
import numeral from "numeral";

const { Title, Text } = Typography;

interface LichProps {
  khoaHocData?: Interface.KhoaHocResponse;
  lopHocData?: Interface.LopHocResponse[];
  selectedLichHoc: number | null;
  setSelectedLichHoc: (index: number | null) => void;
  formatDate: (dateString: string) => string;
  formatLichHocDisplay: (lopHoc: Interface.LopHocResponse) => string;
  calculateSoBuoiHoc: (lopHoc: Interface.LopHocResponse) => number;
  handleDangKy: () => void;
}

const Lich: React.FC<LichProps> = ({
  khoaHocData,
  lopHocData,
  selectedLichHoc,
  setSelectedLichHoc,
  formatDate,
  formatLichHocDisplay,
  calculateSoBuoiHoc,
  handleDangKy,
}) => {
  const hasDiscount =
    typeof khoaHocData?.idUuDai === "number" &&
    khoaHocData.idUuDai > 0 &&
    typeof khoaHocData.phanTramGiam === "number" &&
    khoaHocData.phanTramGiam > 0;

  const discountedFee = hasDiscount
    ? Math.round(
        (khoaHocData?.hocPhi || 0) *
          (1 - (khoaHocData?.phanTramGiam || 0) / 100)
      )
    : khoaHocData?.hocPhi;

  return (
    <Card className="shadow-sm border-0 rounded-lg sticky top-6">
      <div className="mb-6">
        <Title level={4} className="text-blue-700 mb-4 uppercase text-center">
          Lịch khai giảng
        </Title>

        {/* Học phí */}
        <div className="mb-4">
          <Text strong className="text-gray-700 text-sm">
            Học phí:
          </Text>
          <div className="mt-1 flex items-center gap-3 flex-wrap">
            {hasDiscount ? (
              <>
                <span className="text-sm line-through text-gray-400">
                  {numeral(khoaHocData?.hocPhi).format("0,0 ₫")} đ
                </span>
                <span className="text-2xl font-extrabold text-red-600">
                  {numeral(discountedFee).format("0,0 ₫")} đ
                </span>
                <Tag
                  color="green"
                  className="text-[11px] font-semibold px-3 py-0.5 rounded-full"
                >
                  -{khoaHocData?.phanTramGiam}%
                </Tag>
              </>
            ) : (
              <span className="text-2xl font-extrabold text-red-600">
                {numeral(khoaHocData?.hocPhi).format("0,0 ₫")} đ
              </span>
            )}
          </div>
        </div>
      </div>

      <Divider className="my-4" />

      {/* Chọn lịch học */}
      <div>
        <Title level={5} className="mb-4">
          Chọn lịch học
        </Title>
        {lopHocData && lopHocData.length > 0 ? (
          <div className="space-y-3 mb-6">
            {lopHocData.map((lopHoc, index) => (
              <div
                key={index}
                onClick={() => setSelectedLichHoc(index)}
                className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedLichHoc === index
                    ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <UserOutlined className="text-blue-500" />
                      <Text strong>{lopHoc.hoTenGV}</Text>
                    </div>

                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <CalendarOutlined className="text-gray-400" />
                        <span>
                          {formatDate(lopHoc.ngayBatDau)} -{" "}
                          {formatDate(lopHoc.ngayKetThuc)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ClockCircleOutlined className="text-gray-400" />
                        <span>{formatLichHocDisplay(lopHoc)}</span>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs">
                      <Tag color="blue">{calculateSoBuoiHoc(lopHoc)} buổi</Tag>
                      <Text type="secondary">
                        {lopHoc.siSoHienTai}/{lopHoc.siSoToiDa} học viên
                      </Text>
                    </div>
                  </div>
                  {selectedLichHoc === index && (
                    <CheckCircleOutlined className="text-blue-500 text-lg" />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg mb-6">
            Chưa có lịch học nào được mở
          </div>
        )}

        {/* Registration Button */}
        <Button
          type="primary"
          size="large"
          block
          onClick={handleDangKy}
          disabled={selectedLichHoc == null}
          className="h-12 text-lg font-semibold uppercase shadow-md hover:shadow-lg transition-all"
        >
          Đăng ký ngay
        </Button>

        {selectedLichHoc == null && (
          <Text type="danger" className="text-xs text-center block mt-2">
            Vui lòng chọn lịch học để tiếp tục
          </Text>
        )}
      </div>
    </Card>
  );
};

export default Lich;
