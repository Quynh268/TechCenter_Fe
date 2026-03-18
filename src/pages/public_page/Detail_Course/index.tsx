import { useState } from "react";
import { khoaHocService } from "../../../services/khoaHoc/khoaHocService";
import { lopHocService } from "../../../services/lopHoc/lopHocService";
import {
  CheckCircleOutlined,
  DownOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import {
  Collapse,
  Skeleton,
  Breadcrumb,
  Card,
  Divider,
  Typography,
} from "antd";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Interface } from "../../../types";
import Lich from "../../../components/layout/Detail_Course/Lich";

const { Title, Text } = Typography;

const DetailCourse = () => {
  const [selectedLichHoc, setSelectedLichHoc] = useState<number | null>(null);
  const navigate = useNavigate();

  const { id } = useParams<{ id?: string }>();

  // Lấy thông tin khóa học
  const {
    data: khoaHocData,
    isLoading: isLoadingKhoaHoc,
    isError: isErrorKhoaHoc,
  } = useQuery({
    queryKey: ["khoahocbyid", id],
    queryFn: () => khoaHocService.getKhoaHocById(id!),
    enabled: !!id,
  });

  // Lấy danh sách lớp học
  const { data: lopHocData, isLoading: isLoadingLopHoc } = useQuery({
    queryKey: ["lophoc", id],
    queryFn: () => lopHocService.getAllLopHocByIdKhoaHoc(id!),
    enabled: !!id,
  });

  // Hàm để loại bỏ HTML tags và lấy text thuần
  const stripHtml = (html: string): string => {
    if (!html) return "";
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  // Parse ketQuaDatDuoc từ HTML string thành mảng
  const parseLearningOutcomes = (htmlString: string): string[] => {
    if (!htmlString) return [];
    const tmp = document.createElement("DIV");
    tmp.innerHTML = htmlString;
    const items: string[] = [];

    // Tìm tất cả các thẻ <li> hoặc <p>
    const listItems = tmp.querySelectorAll("li, p");
    listItems.forEach((item) => {
      const text = item.textContent?.trim();
      if (text) items.push(text);
    });

    // Nếu không có thẻ list, tách theo dấu xuống dòng hoặc dấu chấm
    if (items.length === 0) {
      const text = stripHtml(htmlString);
      items.push(
        ...text.split(/\n|\./).filter((item) => item.trim().length > 0)
      );
    }

    return items;
  };

  // Lấy learning outcomes từ API
  const learningOutcomes = khoaHocData?.data?.ketQuaDatDuoc
    ? parseLearningOutcomes(khoaHocData.data.ketQuaDatDuoc)
    : [];

  // Parse mô tả thành bullet points
  const parseDescription = (htmlString: string): string[] => {
    if (!htmlString) return [];
    const tmp = document.createElement("DIV");
    tmp.innerHTML = htmlString;
    const items: string[] = [];

    // Tìm tất cả các thẻ <li> hoặc <p>
    const listItems = tmp.querySelectorAll("li, p");
    listItems.forEach((item) => {
      const text = item.textContent?.trim();
      if (text) items.push(text);
    });

    // Nếu không có thẻ list, tách theo dấu xuống dòng
    if (items.length === 0) {
      const text = stripHtml(htmlString);
      items.push(...text.split(/\n/).filter((item) => item.trim().length > 0));
    }

    return items;
  };

  const descriptionPoints = khoaHocData?.data?.moTa
    ? parseDescription(khoaHocData.data.moTa)
    : [];

  // Format date từ API
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Format time từ API (giobatdau, gioketthuc)
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  // Format lịch học để hiển thị
  const formatLichHocDisplay = (lopHoc: Interface.LopHocResponse) => {
    if (!lopHoc.lichHocs || lopHoc.lichHocs.length === 0) return "";
    const lichHocs = lopHoc.lichHocs.map((lh) => {
      const gioBatDau = formatTime(lh.giobatdau);
      const gioKetThuc = formatTime(lh.gioketthuc);
      return `${lh.thuName} (${gioBatDau} - ${gioKetThuc})`;
    });
    return lichHocs.join(", ");
  };

  // Tính số buổi học từ ngày bắt đầu đến ngày kết thúc và số lịch học trong tuần
  const calculateSoBuoiHoc = (lopHoc: Interface.LopHocResponse) => {
    if (!lopHoc.lichHocs || lopHoc.lichHocs.length === 0) return 0;
    const ngayBatDau = new Date(lopHoc.ngayBatDau);
    const ngayKetThuc = new Date(lopHoc.ngayKetThuc);
    const soNgay = Math.ceil(
      (ngayKetThuc.getTime() - ngayBatDau.getTime()) / (1000 * 60 * 60 * 24)
    );
    const soTuan = Math.ceil(soNgay / 7);
    return soTuan * lopHoc.lichHocs.length;
  };

  const handleDangKy = () => {
    if (selectedLichHoc === null) {
      alert("Vui lòng chọn lịch học!");
      return;
    }
    const lopHocSelected = lopHocData?.data?.[selectedLichHoc];

    // truyền thông tin khóa học và lớp học viên chọn qua phần thanh toán
    navigate("/pay", {
      state: {
        khoaHoc: khoaHocData?.data,
        lopHoc: lopHocSelected,
        idKhoaHoc: id,
      },
    });
  };

  if (isLoadingKhoaHoc || isLoadingLopHoc) {
    return (
      <div className="container mx-auto max-w-7xl py-8 px-4">
        <Skeleton active paragraph={{ rows: 10 }} />
      </div>
    );
  }

  if (isErrorKhoaHoc || !khoaHocData?.data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600">Không tìm thấy khóa học</div>
      </div>
    );
  }

  const collapseItems = [
    {
      key: "3",
      label: (
        <span className="text-lg font-semibold text-gray-900">
          KẾT QUẢ ĐẠT ĐƯỢC
        </span>
      ),
      children: (
        <div className="space-y-2">
          {learningOutcomes.length > 0 ? (
            learningOutcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircleOutlined className="text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{outcome}</span>
              </div>
            ))
          ) : (
            <div className="text-gray-700">
              {khoaHocData?.data?.ketQuaDatDuoc && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: khoaHocData.data.ketQuaDatDuoc,
                  }}
                />
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "4",
      label: (
        <span className="text-lg font-semibold text-gray-900">
          NỘI DUNG KHÓA HỌC
        </span>
      ),
      children: (
        <div className="text-gray-700">
          {khoaHocData?.data?.noiDungKhoaHoc ? (
            <div
              dangerouslySetInnerHTML={{
                __html: khoaHocData.data.noiDungKhoaHoc,
              }}
            />
          ) : (
            <div>Nội dung khóa học đang được cập nhật...</div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8 md:py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              {
                href: "/",
                title: <HomeOutlined />,
              },
              {
                href: "/khoa-hoc",
                title: "Khóa học",
              },
              {
                title: khoaHocData?.data.tenKhoaHoc,
              },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Course Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-sm rounded-lg border-0">
              <div className="relative rounded-lg overflow-hidden mb-6">
                <div className="aspect-video relative">
                  <img
                    src={khoaHocData?.data.anhDaiDien}
                    alt={khoaHocData?.data.tenKhoaHoc}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <Title level={2} className="mb-4 text-gray-900">
                {khoaHocData?.data.tenKhoaHoc}
              </Title>

              {descriptionPoints.length > 0 && (
                <div className="space-y-3 mb-6">
                  {descriptionPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircleOutlined className="text-green-500 mt-1 flex-shrink-0" />
                      <Text className="text-gray-700 text-base">{point}</Text>
                    </div>
                  ))}
                </div>
              )}

              <Divider />

              <Collapse
                items={collapseItems}
                expandIcon={({ isActive }) => (
                  <DownOutlined
                    rotate={isActive ? 180 : 0}
                    className="text-blue-500"
                  />
                )}
                ghost
                className="custom-collapse"
                defaultActiveKey={["3", "4"]}
              />
            </Card>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <Lich
                khoaHocData={khoaHocData?.data}
                lopHocData={lopHocData?.data}
                selectedLichHoc={selectedLichHoc}
                setSelectedLichHoc={setSelectedLichHoc}
                formatDate={formatDate}
                formatLichHocDisplay={formatLichHocDisplay}
                calculateSoBuoiHoc={calculateSoBuoiHoc}
                handleDangKy={handleDangKy}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCourse;
