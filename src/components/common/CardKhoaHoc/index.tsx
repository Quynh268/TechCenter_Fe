import { FaGraduationCap } from "react-icons/fa";
import React from "react";
import numeral from "numeral";
import { Link } from "react-router-dom";

interface CardKhoaHocProps {
  idKhoaHoc: string;
  tenKhoaHoc: string;
  moTa: string;
  hocPhi: number;
  idUuDai?: number;
  phanTramGiam?: number;
  anhDaiDien: string;
  tenCapDo: string;
  mauSac: string;
  ketQuaDatDuoc: string;
  noiDungKhoaHoc: string;
  tenLoaiKyNang: string;
  onClick?: () => void;
}

const CardKhoaHoc: React.FC<CardKhoaHocProps> = ({
  idKhoaHoc,
  tenKhoaHoc,
  moTa,
  hocPhi,
  idUuDai,
  phanTramGiam,
  anhDaiDien,
  tenCapDo,
  mauSac,
}) => {
  // Hàm để loại bỏ HTML tags và lấy text thuần
  const stripHtml = (html: string): string => {
    if (!html) return "";
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const hasDiscount =
    typeof idUuDai === "number" &&
    idUuDai > 0 &&
    typeof phanTramGiam === "number" &&
    phanTramGiam > 0;

  const discountedFee = hasDiscount
    ? Math.round(hocPhi * (1 - phanTramGiam! / 100))
    : hocPhi;

  return (
    <Link to={`/courses/${idKhoaHoc}`} className="block h-full">
      <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex h-full border border-gray-100">
        {/* Left Image Section - 40% width */}
        <div className="w-5/12 relative overflow-hidden">
          <img
            alt={tenKhoaHoc}
            src={anhDaiDien}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Content Section - 60% width */}
        <div className="w-7/12 p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-blue-900 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
              {tenKhoaHoc}
            </h3>

            <div className="space-y-2.5">
              {/* Mô tả */}
              {moTa && (
                <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-2">
                  {stripHtml(moTa)}
                </p>
              )}

              {/* Cấp độ */}
              <div className="flex items-center gap-2 text-xs flex-wrap mb-2">
                <span
                  className={`px-2 py-1 rounded font-medium text-white`}
                  style={{ backgroundColor: mauSac || "#1890ff" }}
                >
                  {tenCapDo}
                </span>
              </div>

              {/* Học phí */}
              <div className="flex items-center gap-3 text-gray-700">
                <FaGraduationCap className="text-lg w-5" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Học phí:</span>
                  {hasDiscount ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs line-through text-gray-400">
                        {numeral(hocPhi).format("0,0")}đ
                      </span>
                      <span className="text-lg font-extrabold text-red-600">
                        {numeral(discountedFee).format("0,0")}đ
                      </span>
                      <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 rounded-full px-2 py-0.5">
                        -{phanTramGiam}%
                      </span>
                    </div>
                  ) : (
                    <span className="text-xl font-extrabold text-blue-700">
                      {numeral(hocPhi).format("0,0")}đ
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-4">
            <button className="cursor-pointer w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2.5 rounded-lg transition-colors text-sm uppercase tracking-wide">
              XEM CHI TIẾT
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardKhoaHoc;
