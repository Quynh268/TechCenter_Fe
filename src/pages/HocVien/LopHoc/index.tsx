import { UserOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Avatar } from "antd";
import { useNavigate } from "react-router-dom";
import { useInfoNguoiDung } from "../../../hooks/useInfoNguoiDung";
import { lopHocService } from "../../../services/lopHoc/lopHocService";
import { Interface } from "../../../types";

const LopHoc = () => {
  const { infoNguoiDung } = useInfoNguoiDung();
  const idHocVien = infoNguoiDung?.idHocVien || infoNguoiDung?.id;
  const navigate = useNavigate();

  const { data: lopHocList = [], isLoading } = useQuery<
    Interface.LopHocResponseByIdHocVien[]
  >({
    queryKey: ["lopHocHocVien", idHocVien],
    queryFn: async () => {
      if (!idHocVien) return [];
      const res = await lopHocService.getDanhSachLopHocByIdHocVien(
        Number(idHocVien)
      );
      return res.data;
    },
    enabled: !!idHocVien,
  });

  const colors = [
    "bg-teal-500",
    "bg-gray-700",
    "bg-blue-500",
    "bg-green-600",
    "bg-purple-600",
    "bg-indigo-600",
    "bg-rose-500",
    "bg-orange-500",
  ];

  return (
    <div className=" bg-white min-h-screen">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Lớp học</h1>
        <p className="text-gray-500">Danh sách các lớp học của bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 bg-gray-100 animate-pulse rounded-lg"
              />
            ))
          : lopHocList.map((lop, idx) => {
              const headerColor = colors[idx % colors.length];
              const anyLop = lop as any;
              const maLop =
                anyLop.idLophoc || anyLop.idLopHoc
                  ? `Lớp ${anyLop.idLophoc || anyLop.idLopHoc}`
                  : "Lớp học";
              const tenLop =
                anyLop.tenKhoaHoc || anyLop.tenKhoahoc || anyLop.tenLop || "";
              const giaoVien =
                anyLop.tenGiaoVien || anyLop.hoTenGV || anyLop.giangVien || "";
              const anhGiaoVien = anyLop.anhGiaoVien;
              const avatarInitial =
                typeof giaoVien === "string" && giaoVien.trim()
                  ? giaoVien.trim().charAt(0).toUpperCase()
                  : "";
              const lichHocs =
                ((anyLop.lichHocs as Interface.LichHocResponse[]) || []) ?? [];

              return (
                <div
                  key={anyLop.idLophoc || anyLop.idLopHoc || idx}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() =>
                    navigate(
                      `/hocvien/lop-hoc-hoc-vien/lop-hoc-chi-tiet/${
                        anyLop.idLophoc || anyLop.idLopHoc
                      }`
                    )
                  }
                >
                  {/* Header */}
                  <div className={`${headerColor} text-white p-4 relative`}>
                    <div className="space-y-1">
                      <div className="font-semibold text-sm">{maLop}</div>
                      {tenLop && (
                        <div className="text-xs opacity-90">{tenLop}</div>
                      )}
                      <div className="text-xs opacity-80">
                        {giaoVien || "Giáo viên"}
                      </div>
                    </div>

                    {/* Avatar overlapping header */}
                    <div className="absolute -bottom-8 right-4">
                      {anhGiaoVien ? (
                        <Avatar
                          size={64}
                          src={anhGiaoVien}
                          className="border-4 border-white shadow-lg"
                        />
                      ) : (
                        <Avatar
                          size={64}
                          className="border-4 border-white shadow-lg bg-gray-500 flex items-center justify-center"
                        >
                          {avatarInitial || <UserOutlined />}
                        </Avatar>
                      )}
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="pt-10 px-4 pb-4 min-h-[100px]">
                    {anyLop.siSoHienTai !== undefined &&
                      anyLop.siSoToiDa !== undefined && (
                        <div className="text-gray-800 font-medium">
                          Sĩ số: {anyLop.siSoHienTai}/{anyLop.siSoToiDa}
                        </div>
                      )}

                    {lichHocs.length > 0 && (
                      <div className="mt-3">
                        <div className="text-xs font-semibold text-gray-700 mb-1">
                          Lịch học:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {lichHocs.map((lh) => (
                            <span
                              key={`${lh.idLichhoc}-${lh.thu}`}
                              className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-xs border border-blue-100"
                            >
                              {lh.thuName || (lh.thu ? `Thứ ${lh.thu}` : "")}
                            </span>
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
  );
};

export default LopHoc;
