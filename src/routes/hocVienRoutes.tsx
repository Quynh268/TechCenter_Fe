import Dashboard from "../pages/HocVien/Dashboard";
import KhoaHoc from "../pages/HocVien/KhoaHoc";
import LichHoc from "../pages/HocVien/LichHoc";
import LopHoc from "../pages/HocVien/LopHoc";
import ChiTietLopHoc_HocVien from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien";
import BaiThi from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien/BaiThi";
import DeThi from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien/DeThi";
import DanhSachHocVien from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien/DanhSachHocVien";
import TaiLieuLopHoc from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien/TaiLieu";
import LuyenThi from "../pages/HocVien/LuyenThi";
import TaiKhoanHocVien from "../pages/HocVien/TaiKhoanHocVien";
import TaiLieu from "../pages/HocVien/TaiLieu";
import KetQuaThi from "../pages/HocVien/KetQuaThi";

import { Interface } from "../types";

export const hocVienRoutes: Interface.AppRoute[] = [
  { path: "dashboard", element: <Dashboard /> },
  { path: "lop-hoc-hoc-vien", element: <LopHoc /> },
  {
    path: "lop-hoc-hoc-vien/lop-hoc-chi-tiet/:idLopHoc",
    element: <ChiTietLopHoc_HocVien />,
  },
  {
    path: "lop-hoc-hoc-vien/lop-hoc-chi-tiet/:idLopHoc/bai-thi",
    element: <BaiThi />,
  },
  {
    path: "lop-hoc-hoc-vien/lop-hoc-chi-tiet/:idLopHoc/de-thi",
    element: <DeThi />,
  },
  {
    path: "lop-hoc-hoc-vien/lop-hoc-chi-tiet/:idLopHoc/danh-sach-hoc-vien",
    element: <DanhSachHocVien />,
  },
  {
    path: "lop-hoc-hoc-vien/lop-hoc-chi-tiet/:idLopHoc/tai-lieu",
    element: <TaiLieuLopHoc />,
  },
  { path: "khoaHoc", element: <KhoaHoc /> },
  { path: "lichhoc", element: <LichHoc /> },
  { path: "luyenthi", element: <LuyenThi /> },
  { path: "tailieu", element: <TaiLieu /> },
  { path: "ketqua", element: <KetQuaThi /> },
  { path: "taiKhoanHocVien", element: <TaiKhoanHocVien /> },
];
