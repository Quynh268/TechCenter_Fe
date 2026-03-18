import {
  BookOutlined,
  CalendarOutlined,
  FilterOutlined,
  SearchOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { lopHocService } from "../../../services/lopHoc/lopHocService";
import { useInfoNguoiDungGiaoVien } from "../../../hooks/useInfoNguoiDungGiaoVien";
import { Interface } from "../../../types";

const LopHocGiangVien = () => {
  const navigate = useNavigate();
  const { infoNguoiDung } = useInfoNguoiDungGiaoVien();
  const idGiaoVien = infoNguoiDung?.idGiaoVien || infoNguoiDung?.id || 5;

  // States for filters
  const [searchText, setSearchText] = useState("");
  const [filterKhoaHoc, setFilterKhoaHoc] = useState<number | "all">("all");

  // Fetch data
  const { data: lopHocListResponse, isLoading } = useQuery({
    queryKey: ["lopHocGiaoVien", idGiaoVien],
    queryFn: () => lopHocService.getAllLopHocByIdGiaoVien(idGiaoVien),
    enabled: !!idGiaoVien,
  });

  // Extract data from response
  const lopHocList: Interface.LopHocResponseByIdGiaoVien[] =
    (lopHocListResponse as any)?.data || [];

  // Get unique khóa học for filter
  const uniqueKhoaHoc = useMemo(() => {
    const khoaHocMap = new Map<number, string>();
    lopHocList.forEach((lop) => {
      if (lop.idKhoahoc && lop.tenKhoaHoc) {
        khoaHocMap.set(lop.idKhoahoc, lop.tenKhoaHoc);
      }
    });
    return Array.from(khoaHocMap.entries()).sort((a, b) => a[0] - b[0]);
  }, [lopHocList]);

  // Filter data
  const filteredLopHoc = useMemo(() => {
    let filtered = lopHocList;

    // Filter by khoa hoc
    if (filterKhoaHoc !== "all") {
      filtered = filtered.filter((lop) => lop.idKhoahoc === filterKhoaHoc);
    }

    // Filter by search text
    if (searchText) {
      filtered = filtered.filter(
        (lop) =>
          lop.tenKhoaHoc?.toLowerCase().includes(searchText.toLowerCase()) ||
          lop.idLophoc.toString().includes(searchText) ||
          `Lớp ${lop.idLophoc}`.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    return filtered;
  }, [lopHocList, filterKhoaHoc, searchText]);

  // Group by khóa học
  const groupedLopHoc = useMemo(() => {
    const groups = new Map<number, Interface.LopHocResponseByIdGiaoVien[]>();
    filteredLopHoc.forEach((lop) => {
      const key = lop.idKhoahoc;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(lop);
    });
    return Array.from(groups.entries()).map(([idKhoaHoc, lops]) => {
      const firstLop = lops[0];
      return {
        idKhoaHoc,
        tenKhoaHoc: firstLop.tenKhoaHoc || "Chưa phân loại",
        lopHocs: lops,
      };
    });
  }, [filteredLopHoc]);

  const formatDate = (date: Date | string | null) => {
    if (!date) return "Chưa có";
    const d = typeof date === "string" ? new Date(date) : date;
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleResetFilters = () => {
    setSearchText("");
    setFilterKhoaHoc("all");
  };

  const hasActiveFilters = filterKhoaHoc !== "all" || searchText !== "";

  return (
    <div className="min-h-full relative pb-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Quản lý lớp học
        </h1>
        <p className="text-sm text-gray-500">
          Tổng số lớp học: {lopHocList.length}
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
              placeholder="Tìm kiếm theo tên khóa học hoặc mã lớp..."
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
              value={filterKhoaHoc}
              onChange={(e) =>
                setFilterKhoaHoc(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white min-w-[200px]"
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
          </div>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredLopHoc.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-gray-400 mb-2">
            <BookOutlined style={{ fontSize: "64px" }} />
          </div>
          <p className="text-gray-600 text-lg font-medium">
            Không tìm thấy lớp học nào
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Thử thay đổi bộ lọc để tìm kiếm
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedLopHoc.map((group) => (
            <div
              key={group.idKhoaHoc}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                      <BookOutlined style={{ fontSize: "20px" }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {group.tenKhoaHoc}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {group.lopHocs.length}{" "}
                        {group.lopHocs.length === 1 ? "lớp học" : "lớp học"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.lopHocs.map((lop) => {
                    const siSoPercent = Math.round(
                      (lop.siSoHienTai / lop.siSoToiDa) * 100
                    );
                    const lichHocs =
                      ((lop as any).lichHocs as Interface.LichHocResponse[]) ||
                      [];
                    return (
                      <div
                        key={lop.idLophoc}
                        onClick={() =>
                          navigate(`/giaovien/lop-hoc-chi-tiet/${lop.idLophoc}`)
                        }
                        className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 cursor-pointer group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md">
                              <TeamOutlined style={{ fontSize: "24px" }} />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                Lớp {lop.idLophoc}
                              </h4>
                              <p className="text-xs text-gray-500">
                                Mã lớp: #{lop.idLophoc}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-2.5">
                            <CalendarOutlined className="text-gray-400 text-sm" />
                            <span className="text-xs text-gray-600">
                              Khai giảng:{" "}
                              <span className="text-gray-800 font-medium">
                                {formatDate(lop.ngayKhaiGiang)}
                              </span>
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <UserOutlined className="text-gray-400 text-sm" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-600">
                                  Sĩ số:
                                </span>
                                <span className="text-xs font-semibold text-gray-800">
                                  {lop.siSoHienTai}/{lop.siSoToiDa}
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    siSoPercent >= 90
                                      ? "bg-red-500"
                                      : siSoPercent >= 70
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                  }`}
                                  style={{ width: `${siSoPercent}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-500 mt-1 block">
                                {siSoPercent}% đã đăng ký
                              </span>
                            </div>
                          </div>

                          {lichHocs.length > 0 && (
                            <div className="pt-3 border-t border-gray-100 space-y-2">
                              <div className="text-xs font-semibold text-gray-700">
                                Lịch học:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {lichHocs.map((lh) => (
                                  <div
                                    key={`${lh.idLichhoc}-${lh.giobatdau}`}
                                    className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs border border-blue-100"
                                  >
                                    <span className="font-semibold">
                                      {lh.thuName || `Thứ ${lh.thu}`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LopHocGiangVien;
