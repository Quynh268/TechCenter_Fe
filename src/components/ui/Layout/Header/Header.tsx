import { useInfoNguoiDung } from "../../../../hooks/useInfoNguoiDung";
import User from "../../../common/User";
import { Link } from "react-router-dom";
import { FaSearch, FaPhoneAlt, FaUser } from "react-icons/fa";


const Header = () => {
  const { infoNguoiDung } = useInfoNguoiDung();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 ">
      <div className="w-full max-w-[1360px] mx-auto  py-2 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 no-underline group">
          {/* Placeholder for Logo */}
          <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
            <span className="italic font-serif"></span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-blue-900 font-bold text-lg uppercase leading-none tracking-wide group-hover:text-blue-700 transition-colors">
              Trung tâm tin học hàng đầu
            </span>
            <span className="text-teal-600 font-semibold text-[10px] md:text-xs uppercase tracking-wider">
              Đào tạo dân công nghệ thông tin
            </span>
          </div>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-4 md:gap-8 ">
          {/* Search Bar */}
          <div className="hidden md:flex items-center relative group">
            <input
              type="text"
              placeholder="Tìm kiếm nội dung..."
              className="pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-blue-500 w-64 text-sm bg-gray-50 transition-all group-hover:bg-white group-hover:shadow-sm"
            />
            <FaSearch className="absolute left-3 text-gray-400 group-hover:text-blue-500 transition-colors" />
          </div>

          {/* Hotline */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-md animate-pulse">
              <FaPhoneAlt size={16} />
            </div>
            <div className="flex flex-col leading-tight ">
              <span className="text-gray-500 text-xs font-medium">
                Tư vấn miễn phí
              </span>
              <span className="text-red-600 font-bold text-sm">
                Hotline: 097 293 1850
              </span>
            </div>
          </div>

          {/* Action Button / User */}
          {infoNguoiDung ? (
            <User name={infoNguoiDung.hoTen} role={infoNguoiDung.vaiTro} />
          ) : (
            <Link
              to="/auth/login"
              className="bg-gradient-to-r from-teal-600 to-blue-800 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <FaUser />
              <span>Đăng Nhập</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
