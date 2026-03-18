import { Typography } from "antd";
import { Interface } from "../../../../../../types";

const { Title, Text } = Typography;

interface ExamHeaderProps {
  examInfo: Interface.BaiThiByIdBaiThiResponse | null;
  examLoading: boolean;
}

const ExamHeader = ({ examInfo, examLoading }: ExamHeaderProps) => {
  if (examLoading) {
    return (
      <div className="mb-5 h-16 flex items-center justify-center text-gray-500 text-sm">
        Đang tải thông tin bài thi...
      </div>
    );
  }

  if (!examInfo) {
    return (
      <div className="mb-5">
        <div className="text-center text-xs text-gray-400">
          Không tải được thông tin bài thi.
        </div>
        <div className="h-px bg-gray-200 mt-4" />
      </div>
    );
  }

  return (
    <div className="mb-5">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div>
            <Title level={3} className="!mb-1 text-blue-600">
              {examInfo.tieuDe}
            </Title>
            <Text strong className="block text-gray-700 mb-1">
              {examInfo.tenKhoaHoc}
            </Text>
            <div className="text-xs text-gray-500 space-y-1">
              <div>
                Lớp:{" "}
                <span className="font-medium">
                  {examInfo.idLop} • Sĩ số: {examInfo.siSoHienTai}/
                  {examInfo.siSoToiDa}
                </span>
              </div>
              <div>
                Thời lượng:{" "}
                <span className="font-semibold text-blue-600">
                  {examInfo.thoiLuong} phút
                </span>
              </div>
            </div>
          </div>

          <div className="text-xs text-right space-y-1 text-gray-500">
            <div>
              Bắt đầu:{" "}
              <span className="font-medium">
                {examInfo.ngayBatDau
                  ? new Date(examInfo.ngayBatDau).toLocaleString("vi-VN")
                  : "-"}
              </span>
            </div>
            <div>
              Kết thúc:{" "}
              <span className="font-medium">
                {examInfo.ngayKetThuc
                  ? new Date(examInfo.ngayKetThuc).toLocaleString("vi-VN")
                  : "-"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="h-px bg-gray-200 mt-4" />
    </div>
  );
};

export default ExamHeader;


