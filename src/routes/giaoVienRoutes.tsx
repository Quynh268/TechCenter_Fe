import BaiTap from "../pages/GiaoVien/BaiTap";
import TaoBaiTap from "../pages/GiaoVien/BaiTap/TaoBaiTap";
import TaoCauHoi from "../pages/GiaoVien/BaiTap/TaoCauHoi";
import LopHocGiangVien from "../pages/GiaoVien/LopHoc";
import DetailLopHoc from "../pages/GiaoVien/LopHoc/DetailLopHoc";
import DanhSachHocVien from "../pages/GiaoVien/LopHoc/DetailLopHoc/DanhSachHocVien";
import TaiLieuLopHoc from "../pages/GiaoVien/LopHoc/DetailLopHoc/TaiLieuLopHoc";
import ChiTietBaiThi from "../pages/GiaoVien/LopHoc/DetailLopHoc/BaiThiHocVien/ChiTietBaiThi";
import { Interface } from "../types";
import LichDay from "../pages/GiaoVien/LichDay";
import DiemDanh from "../pages/GiaoVien/LichDay/DiemDanh";
import Dashboard from "../pages/GiaoVien/Dashboard";

const QuanLyHocVien = () => <div>Quan Ly Hoc Vien</div>;
const TaiKhoan = () => <div>Tai Khoan Giao Vien</div>;

export const giaoVienRoutes: Interface.AppRoute[] = [
  { path: "dashboard", element: <Dashboard /> },
  { path: "lop-hoc", element: <LopHocGiangVien /> },
  { path: "lop-hoc-chi-tiet/:idLopHoc", element: <DetailLopHoc /> },
  {
    path: "lop-hoc-chi-tiet/:idLopHoc/danh-sach-hoc-vien",
    element: <DanhSachHocVien />,
  },
  {
    path: "lop-hoc-chi-tiet/:idLopHoc/tai-lieu",
    element: <TaiLieuLopHoc />,
  },
  {
    path: "lop-hoc-chi-tiet/:idLopHoc/ket-qua-thi/:idKetqua",
    element: <ChiTietBaiThi />,
  },
  { path: "lich-day", element: <LichDay /> },
  {
    path: "lich-day/diemdanh/:idLop/:idLHCT",
    element: <DiemDanh />,
  },
  { path: "hoc-vien", element: <QuanLyHocVien /> },
  { path: "bai-tap-de-thi", element: <BaiTap /> },
  { path: "bai-tap-de-thi/tao-moi", element: <TaoBaiTap /> },
  { path: "bai-tap-de-thi/tao-cau-hoi/:idBaiThi", element: <TaoCauHoi /> },
  { path: "tai-khoan", element: <TaiKhoan /> },
];
