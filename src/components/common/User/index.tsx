import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { logout } from "../../../store/features/auth/authSlice";
import { useNavigate } from "react-router-dom";

interface UserProps {
  name: string;
  role: number;
}

const getInitial = (name: string) => {
  if (!name) return "?";
  return name.trim().charAt(0).toUpperCase();
};

const mapRoleLabel = (role: number | string) => {
  if (typeof role === "number") {
    switch (role) {
      case 1:
        return "Giáo Viên";
      case 2:
        return "Học Viên";
      case 3:
        return "Admin";
      default:
        return "Khách";
    }
  }
};

const User = ({ name, role }: UserProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    window.location.reload();
  };

  const handleGoToAccount = () => {
    // Điều hướng sang trang tài khoản học viên
    navigate("/hocvien/taiKhoanHocVien");
  };
  return (
    <div className="relative group flex items-center gap-3 rounded-lg px-4 py-2 cursor-pointer">
      <div className="w-10 h-10 rounded-full bg-green-800 flex items-center justify-center text-white font-bold text-lg">
        {getInitial(name)}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-[15px] text-gray-900 leading-tight">
          {name}
        </span>
        <span className="text-sm text-gray-500 leading-tight">
          {mapRoleLabel(role)}
        </span>
      </div>
      {/* Dropdown menu */}
      <div className="absolute top-14 right-[-50px] w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300">
        <ul className="flex flex-col">
          <li
            className="px-5 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
            onClick={handleGoToAccount}
          >
            <FaUser className="text-gray-500" /> Tài Khoản
          </li>
          <li
            className="px-5 py-2 hover:bg-gray-100 cursor-pointer text-red-500 flex items-center gap-3"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="text-red-500" /> Đăng xuất
          </li>
        </ul>
      </div>
    </div>
  );
};

export default User;
