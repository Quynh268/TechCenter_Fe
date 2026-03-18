import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  Tag,
  Button,
  Space,
  Typography,
  Spin,
  Empty,
  message,
  Card,
  Select,
} from "antd";
import {
  DownloadOutlined,
  FileTextOutlined,
  CalendarOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import { useHocVien } from "../../../hooks/useInfoNguoiDung";
import { tailieuService } from "../../../services/tailieu/tailieuService";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Option } = Select;

interface TaiLieuItem {
  idTailieu: number;
  tieudetl: string;
  motatl: string;
  urltailieu: string;
  ngaydangtl: string;
  isPublic: boolean;
  idLophoc: number;
  tenKhoaHoc: string;
  hotengv: string | null;
}

interface TaiLieuGroup {
  tenKhoaHoc: string;
  taiLieus: TaiLieuItem[];
}

const TaiLieu = () => {
  return <div>sdsd</div>;
  // const { hocVien } = useHocVien();
  // const [selectedKhoaHoc, setSelectedKhoaHoc] = useState<string | undefined>(
  //   undefined
  // );
  // const { data, isLoading, isError, error } = useQuery({
  //   queryKey: ["tailieu-hocvien", hocVien?.idHocVien],
  //   queryFn: () => tailieuService.getTaiLieuByIdHocVien(hocVien!.idHocVien!),
  //   enabled: !!hocVien?.idHocVien,
  // });
  // // Flatten dữ liệu từ group theo khóa học thành mảng phẳng
  // const allTaiLieuList: TaiLieuItem[] = data?.data
  //   ? data.data.flatMap((group: TaiLieuGroup) =>
  //       group.taiLieus.map((tl) => ({
  //         ...tl,
  //         tenKhoaHoc: group.tenKhoaHoc,
  //       }))
  //     )
  //   : [];
  // // Lấy danh sách khóa học duy nhất
  // const khoaHocList = useMemo(() => {
  //   const uniqueKhoaHoc = Array.from(
  //     new Set(allTaiLieuList.map((tl) => tl.tenKhoaHoc))
  //   );
  //   return uniqueKhoaHoc.sort();
  // }, [allTaiLieuList]);
  // // Lọc tài liệu theo khóa học được chọn
  // const taiLieuList = useMemo(() => {
  //   if (!selectedKhoaHoc) return allTaiLieuList;
  //   return allTaiLieuList.filter((tl) => tl.tenKhoaHoc === selectedKhoaHoc);
  // }, [allTaiLieuList, selectedKhoaHoc]);
  // const formatDate = (dateString: string) => {
  //   try {
  //     const date = new Date(dateString);
  //     if (isNaN(date.getTime())) return "Chưa có";
  //     return date.toLocaleDateString("vi-VN", {
  //       year: "numeric",
  //       month: "2-digit",
  //       day: "2-digit",
  //     });
  //   } catch {
  //     return "Chưa có";
  //   }
  // };
  // const handleDownload = (url: string) => {
  //   if (!url) {
  //     message.warning("Link tài liệu không hợp lệ");
  //     return;
  //   }
  //   window.open(url, "_blank");
  // };
  // const columns: ColumnsType<TaiLieuItem> = [
  //   {
  //     title: <span className="text-[15px] font-semibold">Tên khóa học</span>,
  //     dataIndex: "tenKhoaHoc",
  //     key: "tenKhoaHoc",
  //     width: 280,
  //     render: (text: string) => (
  //       <span className="text-sm font-medium text-[#262626]">{text}</span>
  //     ),
  //   },
  //   {
  //     title: (
  //       <span className="text-[15px] font-semibold">Tiêu đề tài liệu</span>
  //     ),
  //     dataIndex: "tieudetl",
  //     key: "tieudetl",
  //     width: 320,
  //     render: (text: string) => (
  //       <Space size="middle">
  //         <FileTextOutlined className="text-base text-blue-500" />
  //         <span className="text-sm text-[#262626]">{text}</span>
  //       </Space>
  //     ),
  //   },
  //   {
  //     title: <span className="text-[15px] font-semibold">Mô tả</span>,
  //     dataIndex: "motatl",
  //     key: "motatl",
  //     ellipsis: { showTitle: false },
  //     render: (text: string) => (
  //       <Text
  //         type="secondary"
  //         className="text-sm leading-relaxed"
  //         ellipsis={{ tooltip: text || "Không có mô tả" }}
  //       >
  //         {text || "Không có mô tả"}
  //       </Text>
  //     ),
  //   },
  //   {
  //     title: <span className="text-[15px] font-semibold">Ngày đăng</span>,
  //     dataIndex: "ngaydangtl",
  //     key: "ngaydangtl",
  //     width: 160,
  //     render: (text: string) => (
  //       <Space size="small">
  //         <CalendarOutlined className="text-sm text-gray-500" />
  //         <span className="text-sm text-[#595959]">{formatDate(text)}</span>
  //       </Space>
  //     ),
  //   },
  //   {
  //     title: <span className="text-[15px] font-semibold">Trạng thái</span>,
  //     dataIndex: "isPublic",
  //     key: "isPublic",
  //     width: 130,
  //     render: (isPublic: boolean) => (
  //       <Tag
  //         color={isPublic ? "green" : "orange"}
  //         className="text-[13px] px-3 py-1"
  //       >
  //         {isPublic ? "Công khai" : "Riêng tư"}
  //       </Tag>
  //     ),
  //   },
  //   {
  //     title: <span className="text-[15px] font-semibold">Thao tác</span>,
  //     key: "action",
  //     width: 140,
  //     render: (_, record) => (
  //       <Button
  //         type="primary"
  //         icon={<DownloadOutlined />}
  //         onClick={() => handleDownload(record.urltailieu)}
  //         className="text-sm"
  //       >
  //         Tải xuống
  //       </Button>
  //     ),
  //   },
  // ];
  // if (isLoading) {
  //   return (
  //     <div className="text-center py-12 px-4">
  //       <Spin size="large" />
  //       <div className="mt-4">Đang tải tài liệu...</div>
  //     </div>
  //   );
  // }
  // if (isError) {
  //   return (
  //     <div className="text-center py-12 px-4">
  //       <Empty
  //         description={
  //           <Text type="danger">
  //             {error?.message || "Có lỗi xảy ra khi tải tài liệu"}
  //           </Text>
  //         }
  //       />
  //     </div>
  //   );
  // }
  // return (
  //   <div className="p-2.5">
  //     <Card className="rounded-lg">
  //       <div className="mb-6">
  //         <Title
  //           level={2}
  //           className="mb-6 text-2xl font-semibold text-[#262626]"
  //         >
  //           Danh sách tài liệu
  //         </Title>
  //         {/* Filter Section */}
  //         <div className="p-4 bg-[#fafafa] rounded-md mb-6">
  //           <Space size="large" className="items-center">
  //             <FilterOutlined className="text-base text-[#595959]" />
  //             <Text strong className="text-[15px] text-[#262626]">
  //               Lọc theo khóa học:
  //             </Text>
  //             <Select
  //               placeholder="Tất cả khóa học"
  //               allowClear
  //               className="w-[350px] text-sm"
  //               value={selectedKhoaHoc}
  //               onChange={(value) => setSelectedKhoaHoc(value)}
  //               size="large"
  //             >
  //               {khoaHocList.map((khoaHoc) => (
  //                 <Option key={khoaHoc} value={khoaHoc}>
  //                   {khoaHoc}
  //                 </Option>
  //               ))}
  //             </Select>
  //             {selectedKhoaHoc && (
  //               <Text type="secondary" className="text-sm">
  //                 ({taiLieuList.length} tài liệu)
  //               </Text>
  //             )}
  //           </Space>
  //         </div>
  //       </div>
  //       {taiLieuList.length === 0 ? (
  //         <Empty
  //           description={
  //             <Text className="text-[15px] text-gray-500">
  //               Chưa có tài liệu nào
  //             </Text>
  //           }
  //         />
  //       ) : (
  //         <Table
  //           columns={columns}
  //           dataSource={taiLieuList}
  //           rowKey="idTailieu"
  //           scroll={{ x: 1200 }}
  //           pagination={{
  //             pageSize: 10,
  //             showSizeChanger: true,
  //             showTotal: (total) => (
  //               <span className="text-sm text-[#595959]">
  //                 Tổng cộng {total} tài liệu
  //               </span>
  //             ),
  //             style: { padding: "16px 0" },
  //           }}
  //           className="text-sm"
  //           rowClassName={() => "table-row-custom"}
  //         />
  //       )}
  //     </Card>
  //     <style>{`
  //       .table-row-custom {
  //         font-size: 14px;
  //       }
  //       .table-row-custom:hover {
  //         background-color: #f0f7ff !important;
  //       }
  //       .ant-table-thead > tr > th {
  //         background-color: #fafafa !important;
  //         font-weight: 600 !important;
  //         font-size: 15px !important;
  //         padding: 16px !important;
  //         border-bottom: 2px solid #e8e8e8 !important;
  //       }
  //       .ant-table-tbody > tr > td {
  //         padding: 16px !important;
  //         border-bottom: 1px solid #f0f0f0 !important;
  //         font-size: 14px !important;
  //       }
  //       .ant-table-tbody > tr {
  //         height: 60px;
  //       }
  //     `}</style>
  //   </div>
  // );
};

export default TaiLieu;
