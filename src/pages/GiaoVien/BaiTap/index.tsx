import {
  FileTextOutlined,
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { baiThiService } from "../../../services/baiThi/baiThiService";
import { loaiBaiThiService } from "../../../services/loaiBaiThi/loaiBaiThiService";
import { useInfoNguoiDungGiaoVien } from "../../../hooks/useInfoNguoiDungGiaoVien";
import { Interface } from "../../../types";

interface AssignmentCardProps {
  idBaithi: number;
  tieude?: string | null;
  tenLoai: string | null;
  idLoaiBaithi: number | null;
  ngayBatDau: string | null;
  ngayKetThuc: string | null;
  thoiLuong: number;
  idLop: number;
  onClick?: () => void;
  onEdit?: (idBaithi: number) => void;
  onDelete?: (idBaithi: number) => void;
}

const AssignmentCard: React.FC<AssignmentCardProps> = ({
  idBaithi,
  tieude,
  tenLoai,
  idLoaiBaithi,
  ngayBatDau,
  ngayKetThuc,
  thoiLuong,
  idLop,
  onClick,
  onEdit,
  onDelete,
}) => {
  const formatDate = (date: string | null) => {
    if (!date) return "Không có";
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  };

  const now = new Date();
  const startDate = ngayBatDau ? new Date(ngayBatDau) : null;
  const endDate = ngayKetThuc ? new Date(ngayKetThuc) : null;

  const isExpired = endDate ? endDate < now : false;
  const isActive =
    startDate && endDate
      ? now >= startDate && now <= endDate
      : startDate
      ? now >= startDate
      : false;

  // Màu sắc cho loại đề thi và loại bài thi
  const getLoaiColor = (idLoai: number | null) => {
    if (!idLoai) return "bg-gradient-to-br from-gray-400 to-gray-500";
    const colors = [
      "bg-gradient-to-br from-blue-500 to-blue-600",
      "bg-gradient-to-br from-purple-500 to-purple-600",
      "bg-gradient-to-br from-pink-500 to-pink-600",
      "bg-gradient-to-br from-indigo-500 to-indigo-600",
      "bg-gradient-to-br from-cyan-500 to-cyan-600",
      "bg-gradient-to-br from-teal-500 to-teal-600",
    ];
    return colors[idLoai % colors.length];
  };

  const getStatusColor = () => {
    if (isExpired) return "bg-red-100 text-red-700 border-red-200";
    if (isActive) return "bg-green-100 text-green-700 border-green-200";
    return "bg-yellow-100 text-yellow-700 border-yellow-200";
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit?.(idBaithi);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(idBaithi);
  };

  return (
    <div
      onClick={onClick}
      className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer group overflow-hidden relative"
    >
      {/* Decorative gradient bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${getLoaiColor(
          idLoaiBaithi
        )}`}
      />

      {/* Action buttons */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        {onEdit && (
          <button
            onClick={handleEdit}
            className="w-8 h-8 flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            title="Chỉnh sửa"
          >
            <EditOutlined style={{ fontSize: "14px" }} />
          </button>
        )}
        {onDelete && (
          <button
            onClick={handleDelete}
            className="w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            title="Xóa"
          >
            <DeleteOutlined style={{ fontSize: "14px" }} />
          </button>
        )}
      </div>

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div
            className={`w-14 h-14 rounded-xl ${getLoaiColor(
              idLoaiBaithi
            )} flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md flex-shrink-0`}
          >
            <FileTextOutlined style={{ fontSize: "26px" }} />
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            {tieude && (
              <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {tieude}
              </h3>
            )}
            {tenLoai && (
              <span className="text-xs font-medium text-gray-500 mb-2">
                {tenLoai}
              </span>
            )}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border w-fit ${getStatusColor()}`}
            >
              {isExpired
                ? "Đã hết hạn"
                : isActive
                ? "Đang diễn ra"
                : "Sắp diễn ra"}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <span className="text-xs text-gray-400 block mb-1">Lớp</span>
          <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
            #{idLop}
          </span>
        </div>
      </div>

      <div className="space-y-2.5 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2.5">
          <CalendarOutlined className="text-gray-400 text-sm" />
          <span className="text-xs text-gray-600">
            Bắt đầu:{" "}
            <span className="text-gray-800 font-medium">
              {formatDate(ngayBatDau)}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <CalendarOutlined className="text-gray-400 text-sm" />
          <span className="text-xs text-gray-600">
            Kết thúc:{" "}
            <span className="text-gray-800 font-medium">
              {formatDate(ngayKetThuc)}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <ClockCircleOutlined className="text-gray-400 text-sm" />
          <span className="text-xs text-gray-600">
            Thời lượng:{" "}
            <span className="text-gray-800 font-semibold">
              {thoiLuong} phút
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

const BaiTap = () => {
  const navigate = useNavigate();
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien = infoNguoiDung?.idGiaoVien || infoNguoiDung?.id || 5;

  // States for filters
  const [searchText, setSearchText] = useState("");
  const [filterLop, setFilterLop] = useState<number | "all">("all");
  const [filterLoaiBaiThi, setFilterLoaiBaiThi] = useState<number | "all">(
    "all"
  );
  const [filterKhoaHoc, setFilterKhoaHoc] = useState<number | "all">("all");

  // Fetch data
  const { data: baiThiListResponse, isLoading } = useQuery({
    queryKey: ["baiThiByGiaoVien", idGiaoVien],
    queryFn: () => baiThiService.getBaiThiIdHocVien(idGiaoVien),
  });

  const { data: loaiBaiThiList } = useQuery({
    queryKey: ["loaiBaiThi"],
    queryFn: () => loaiBaiThiService.getAllLoaiBaiThi(),
  });

  // Extract data from response
  const baiThiGroups: Interface.BaithiGroup[] =
    (baiThiListResponse as any)?.data || [];

  // Flatten all bai thi items
  const allBaiThiItems = useMemo(() => {
    return baiThiGroups.flatMap((group) =>
      group.baithis.map((item) => ({
        ...item,
        idKhoaHoc: group.idKhoaHoc,
        tenKhoaHoc: group.tenKhoaHoc,
      }))
    );
  }, [baiThiGroups]);

  // Get unique values for filters
  const uniqueLop = useMemo(() => {
    const lopSet = new Set(allBaiThiItems.map((item) => item.idLop));
    return Array.from(lopSet).sort((a, b) => a - b);
  }, [allBaiThiItems]);

  const uniqueKhoaHoc = useMemo(() => {
    const khoaHocMap = new Map<number, string>();
    baiThiGroups.forEach((group) => {
      if (group.idKhoaHoc && group.tenKhoaHoc) {
        khoaHocMap.set(group.idKhoaHoc, group.tenKhoaHoc);
      }
    });
    return Array.from(khoaHocMap.entries()).sort((a, b) => a[0] - b[0]);
  }, [baiThiGroups]);

  // Filter data
  const filteredBaiThiGroups = useMemo(() => {
    let filtered = baiThiGroups;

    // Filter by khoa hoc
    if (filterKhoaHoc !== "all") {
      filtered = filtered.filter((group) => group.idKhoaHoc === filterKhoaHoc);
    }

    // Filter by lop
    if (filterLop !== "all") {
      filtered = filtered.map((group) => ({
        ...group,
        baithis: group.baithis.filter((item) => item.idLop === filterLop),
      }));
    }

    // Filter by loai bai thi
    if (filterLoaiBaiThi !== "all") {
      filtered = filtered.map((group) => ({
        ...group,
        baithis: group.baithis.filter(
          (item) => item.idLoaiBaithi === filterLoaiBaiThi
        ),
      }));
    }

    // Filter by search text
    if (searchText) {
      filtered = filtered.map((group) => ({
        ...group,
        baithis: group.baithis.filter(
          (item) =>
            item.tenLoai?.toLowerCase().includes(searchText.toLowerCase()) ||
            group.tenKhoaHoc
              ?.toLowerCase()
              .includes(searchText.toLowerCase()) ||
            item.idLop.toString().includes(searchText)
        ),
      }));
    }

    // Remove groups with no baithis
    return filtered.filter((group) => group.baithis.length > 0);
  }, [baiThiGroups, filterKhoaHoc, filterLop, filterLoaiBaiThi, searchText]);

  const handleResetFilters = () => {
    setSearchText("");
    setFilterLop("all");
    setFilterLoaiBaiThi("all");
    setFilterKhoaHoc("all");
  };

  const hasActiveFilters =
    filterLop !== "all" ||
    filterLoaiBaiThi !== "all" ||
    filterKhoaHoc !== "all" ||
    searchText !== "";

  const handleEdit = (idBaithi: number) => {
    // Navigate to edit page - có thể là trang tao-moi với id hoặc trang edit riêng
    navigate(`tao-moi?id=${idBaithi}`);
    // Hoặc nếu có route edit riêng: navigate(`edit/${idBaithi}`);
  };

  const handleDelete = (idBaithi: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài thi này không?")) {
      // TODO: Gọi API xóa bài thi
      // deleteBaiThiMutation.mutate(idBaithi);
      console.log("Delete bai thi:", idBaithi);
      alert("Chức năng xóa đang được phát triển");
    }
  };

  return (
    <div className="min-h-full relative pb-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Quản lý bài tập
        </h1>
        <p className="text-sm text-gray-500">
          Tổng số bài tập: {allBaiThiItems.length}
        </p>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-6">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên bài thi, khóa học hoặc lớp..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
            />
            {searchText && (
              <button
                onClick={() => setSearchText("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            )}
          </div>

          {/* Filter Row */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-gray-600">
              <FilterOutlined className="text-base" />
              <span className="text-sm font-semibold">Bộ lọc:</span>
            </div>

            <select
              value={filterLop}
              onChange={(e) =>
                setFilterLop(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white min-w-[140px]"
            >
              <option value="all">Tất cả lớp</option>
              {uniqueLop.map((idLop) => (
                <option key={idLop} value={idLop}>
                  Lớp #{idLop}
                </option>
              ))}
            </select>

            <select
              value={filterLoaiBaiThi}
              onChange={(e) =>
                setFilterLoaiBaiThi(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white min-w-[170px]"
            >
              <option value="all">Tất cả loại đề thi</option>
              {loaiBaiThiList?.data?.map((loai: Interface.LoaiBaiThi) => (
                <option key={loai.idLoaibaithi} value={loai.idLoaibaithi}>
                  {loai.tenloai}
                </option>
              ))}
            </select>

            <select
              value={filterKhoaHoc}
              onChange={(e) =>
                setFilterKhoaHoc(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white min-w-[190px]"
            >
              <option value="all">Tất cả khóa học</option>
              {uniqueKhoaHoc.map(([id, ten]) => (
                <option key={id} value={id}>
                  {ten}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
              >
                Xóa bộ lọc
              </button>
            )}

            <button
              onClick={() => navigate("tao-moi")}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200/50 hover:shadow-xl transition-all duration-200 ml-auto"
            >
              <PlusOutlined />
              <span>Tạo bài tập</span>
            </button>
          </div>

          {/* Legend for loại đề thi */}
          {loaiBaiThiList?.data && loaiBaiThiList.data.length > 0 && (
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Chú thích màu loại đề thi:
                </span>
              </div>
              <div className="flex flex-wrap gap-4">
                {loaiBaiThiList.data.map((loai: Interface.LoaiBaiThi) => {
                  const getColorClass = (idLoai: number) => {
                    const colors = [
                      "bg-gradient-to-br from-blue-500 to-blue-600",
                      "bg-gradient-to-br from-purple-500 to-purple-600",
                      "bg-gradient-to-br from-pink-500 to-pink-600",
                      "bg-gradient-to-br from-indigo-500 to-indigo-600",
                      "bg-gradient-to-br from-cyan-500 to-cyan-600",
                      "bg-gradient-to-br from-teal-500 to-teal-600",
                    ];
                    return colors[idLoai % colors.length];
                  };
                  return (
                    <div
                      key={loai.idLoaibaithi}
                      className="flex items-center gap-2"
                    >
                      <div
                        className={`w-4 h-4 rounded ${getColorClass(
                          loai.idLoaibaithi
                        )}`}
                      />
                      <span className="text-xs text-gray-600">
                        {loai.tenloai}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredBaiThiGroups.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-gray-400 mb-2">
            <FileTextOutlined style={{ fontSize: "64px" }} />
          </div>
          <p className="text-gray-600 text-lg font-medium">
            Không tìm thấy bài tập nào
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Thử thay đổi bộ lọc để tìm kiếm
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBaiThiGroups.map((group) => (
            <div
              key={group.idKhoaHoc || `group-${group.tenKhoaHoc}`}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {group.tenKhoaHoc || "Chưa phân loại"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {group.baithis.length}{" "}
                      {group.baithis.length === 1 ? "bài tập" : "bài tập"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.baithis.map((baiThi) => (
                    <AssignmentCard
                      key={baiThi.idBaithi}
                      idBaithi={baiThi.idBaithi}
                      tieude={(baiThi as any).tieude}
                      tenLoai={baiThi.tenLoai}
                      idLoaiBaithi={baiThi.idLoaiBaithi}
                      ngayBatDau={baiThi.ngayBatDau}
                      ngayKetThuc={baiThi.ngayKetThuc}
                      thoiLuong={baiThi.thoiLuong}
                      idLop={baiThi.idLop}
                      onClick={() => {
                        // Navigate to detail or edit page
                        console.log("Navigate to bai thi:", baiThi.idBaithi);
                      }}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BaiTap;
