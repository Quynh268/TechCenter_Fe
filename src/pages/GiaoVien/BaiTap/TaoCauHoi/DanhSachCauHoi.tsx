import { DeleteOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Button, Dropdown, Empty, Skeleton, Typography } from "antd";
import { useParams } from "react-router-dom";
import { cauHoiService } from "../../../../services/cauHoi/cauHoiService";

const { Text } = Typography;

const DanhSachCauHoi = () => {
  const { idBaiThi } = useParams();

  const { data: listCauHoi, isLoading } = useQuery({
    queryKey: ["cauHoi", idBaiThi],
    queryFn: () => cauHoiService.getCauHoiByIdBaiThi(Number(idBaiThi)),
    enabled: !!idBaiThi,
  });

  const totalScore =
    listCauHoi?.data?.reduce((sum, item) => sum + (item.diem || 0), 0) || 0;
  const totalQuestions = listCauHoi?.data?.length || 0;

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-md p-4"
          >
            <Skeleton active paragraph={{ rows: 2 }} />
          </div>
        ))}
      </div>
    );
  }

  if (!listCauHoi?.data || listCauHoi.data.length === 0) {
    return (
      <div className="bg-white border border-gray-200 border-dashed rounded-md p-8">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-gray-500">Chưa có câu hỏi nào được tạo</span>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Summary */}
      <div className="bg-white border border-gray-200 rounded-md p-4">
        <div className="flex items-center gap-6">
          <div>
            <Text className="text-gray-500 text-xs block mb-1">
              Tổng số câu
            </Text>
            <Text className="text-gray-800 text-lg font-semibold">
              {totalQuestions}
            </Text>
          </div>
          <div className="h-8 w-px bg-gray-200"></div>
          <div>
            <Text className="text-gray-500 text-xs block mb-1">Tổng điểm</Text>
            <Text className="text-gray-800 text-lg font-semibold">
              {totalScore}
            </Text>
          </div>
        </div>
      </div>

      {/* Question List */}
      <div className="flex flex-col gap-3">
        {listCauHoi.data.map((item, index) => (
          <div
            key={item.idCauHoi}
            className="bg-white border border-gray-200 rounded-md p-4 hover:border-gray-300 transition-colors group"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                    Câu {index + 1}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      item.mucDo === "Dễ"
                        ? "bg-green-50 text-green-700"
                        : item.mucDo === "Trung bình"
                        ? "bg-yellow-50 text-yellow-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {item.mucDo}
                  </span>
                  <span className="text-xs text-gray-600">
                    {item.diem} điểm
                  </span>
                  <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded ml-auto">
                    {item.loaiCauHoi}
                  </span>
                </div>

                <div
                  className="text-gray-800 text-sm"
                  dangerouslySetInnerHTML={{ __html: item.cauHoi || "" }}
                />
              </div>

              <Dropdown
                menu={{
                  items: [
                    {
                      key: "edit",
                      icon: <EditOutlined />,
                      label: "Chỉnh sửa",
                    },
                    {
                      key: "delete",
                      icon: <DeleteOutlined />,
                      label: "Xóa",
                      danger: true,
                    },
                  ],
                }}
                trigger={["click"]}
              >
                <Button
                  type="text"
                  icon={<MoreOutlined />}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 !w-8 !h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </Dropdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DanhSachCauHoi;
