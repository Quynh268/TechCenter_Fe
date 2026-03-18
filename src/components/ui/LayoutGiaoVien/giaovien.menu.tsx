import {
  LuLayoutDashboard,
  LuBookOpen,
  LuCalendarDays,
  LuUsers,
  LuClipboardList,
  LuUser,
} from "react-icons/lu";
import { MenuProps } from "antd";
import { Link } from "react-router-dom";

export const giaoVienMenuItems: MenuProps["items"] = [
  {
    key: "dashboard",
    icon: <LuLayoutDashboard />,
    label: <Link to="dashboard">Màn hình chính</Link>,
  },
  {
    key: "lop-hoc",
    icon: <LuBookOpen />,
    label: <Link to="lop-hoc">Lớp học của tôi</Link>,
  },
  {
    key: "lich-day",
    icon: <LuCalendarDays />,
    label: <Link to="lich-day">Lịch dạy</Link>,
  },
  // {
  //     key: "hoc-vien",
  //     icon: <LuUsers />,
  //     label: <Link to="hoc-vien">Quản lý học viên</Link>,
  // },
  {
    key: "bai-tap-de-thi",
    icon: <LuClipboardList />,
    label: <Link to="bai-tap-de-thi">Bài tập và đề thi</Link>,
  },
  {
    key: "tai-khoan",
    icon: <LuUser />,
    label: <Link to="tai-khoan">Tài khoản</Link>,
  },
];
