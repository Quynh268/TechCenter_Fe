import { MenuProps } from "antd";
import {
  LuBookOpen,
  LuCalendarDays,
  LuLayoutDashboard,
  LuTrophy,
  LuUser,
} from "react-icons/lu";
import { Link } from "react-router-dom";

export const hocVienMenuItems: MenuProps["items"] = [
  {
    key: "dashboard",
    icon: <LuLayoutDashboard />,
    label: <Link to="dashboard">Màn hình chính</Link>,
  },

  {
    key: "khoaHoc",
    icon: <LuBookOpen />,
    label: <Link to="khoaHoc">Khóa học</Link>,
  },

  {
    key: "lopHoc",
    icon: <LuBookOpen />,
    label: <Link to="lop-hoc-hoc-vien">Lớp học</Link>,
  },
  {
    key: "lichhoc",
    icon: <LuCalendarDays />,
    label: <Link to="lichhoc">Lịch học</Link>,
  },

  // {
  //   key: "luyenthi",
  //   icon: <LuPencilLine />,
  //   label: <Link to="luyenthi">Luyện thi</Link>,
  // },
  // {
  //   key: "tailieu",
  //   icon: <LuFileText />,
  //   label: <Link to="tailieu">Tài liệu</Link>,
  // },
  {
    key: "ketqua",
    icon: <LuTrophy />,
    label: <Link to="ketqua">Kết quả thi</Link>,
  },
  {
    key: "taiKhoanHocVien",
    icon: <LuUser />,
    label: <Link to="taiKhoanHocVien">Tài Khoản</Link>,
  },
];
