import { RouteObject } from "react-router-dom";

export type Response<T> = {
  status: number;
  message: string;
  data: T;
};

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterResponse {
  token: string;
  user: User;
}

export interface User {
  idTaikhoan: number;
  tendangnhap: string;
  vaiTro: number;
}

export type AppRoute = RouteObject & {
  path: string;
  element: React.ReactNode;
  isAuth?: boolean; // true = chỉ user đăng nhập mới truy cập
  // roles?: string[]; // phân quyền theo vai trò (optional)
};

export type KhoaHocResponse = {
  idKhoaHoc: string;
  tenKhoaHoc: string;
  moTa: string;
  hocPhi: number;
  anhDaiDien: string;
  tenCapDo: string;
  mauSac: string;
  ketQuaDatDuoc: string;
  noiDungKhoaHoc: string;
  tenLoaiKyNang: string;
  idUuDai: number;
  phanTramGiam: number;
};

export type LichHocResponse = {
  idLichhoc: number;
  idLophoc: number;
  thu: number;
  giobatdau: string;
  gioketthuc: string;
  thuName: string;
};

export type LopHocResponse = {
  ngayKhaiGiang: string;
  ngayBatDau: string;
  ngayKetThuc: string;
  siSoHienTai: number;
  siSoToiDa: number;
  idKhoaHoc: number;
  hoTenGV: string;
  lichHocs: LichHocResponse[];
};

export type LopHocResponseByIdGiaoVien = {
  idLophoc: number;
  idKhoahoc: number;
  tenKhoaHoc: string;
  idGvChinh: number;
  idGiaoVienPhanCong: number;
  ngayKhaiGiang: Date;
  siSoHienTai: number;
  siSoToiDa: number;
  lichHocs: LichHocResponse[];
};

export type LopHocResponseByIdHocVien = {
  idLophoc: number;
  idKhoahoc: number;
  tenKhoaHoc: string;
  idGvChinh: number;
  idGiaoVienPhanCong: number;
  ngayKhaiGiang: Date;
  siSoHienTai: number;
  siSoToiDa: number;
  lichHocs: LichHocResponse[];
  tenGiaoVien: string;
  anhGiaoVien: string;
};

export type ThanhToan = {
  idDangky?: number | null; // lowercase to match API
  sotien?: number | null; // lowercase to match API
  phuongthuctt?: string | null; // lowercase to match API
  magiaodich?: string | null; // lowercase to match API
  trangthai?: string | null; // lowercase to match API
  ngaytt?: string | null; // lowercase to match API
  noidung?: string | null; // lowercase to match API
};

export type InsertHoaDonDTO = {
  maHd?: string | null; // lowercase to match API
  idHocvien?: number | null; // lowercase to match API
  idLophoc?: string | null; // lowercase to match API
  tongtien?: string | null; // lowercase to match API
  ghichu?: string | null; // lowercase to match API
  trangthai?: string | null; // lowercase to match API
};

export type DangKyHocForm = {
  idHV?: number | null;
  idLopHoc?: number | null;
  ngayDangKy: string; // ISO string (Date)
  soTienGiam?: number | null;
  tongTien?: number | null;
  insertHoaDonDTO?: InsertHoaDonDTO | null;
};

// Interface cho khóa học đã đăng ký của học viên
export type KhoaHocDaDangKy = {
  idDangKy?: number;
  idKhoaHoc: string;
  tenKhoaHoc: string;
  moTa?: string;
  hocPhi?: number;
  anhDaiDien?: string;
  tenCapDo?: string;
  mauSac?: string;
  ngayDangKy?: string;
  trangThai?: string;
  tongTien?: number;
  hoTenGV?: string;
  ngayKhaiGiang?: string;
  ngayKetThucDuKien?: string;
  idLopHoc?: number;
};

export type HocVienResponse = {
  idTaiKhoan?: number;
  idHocVien?: number;
  hoTenHv?: string;
  gioiTinhHv?: string;
  ngaySinhHv?: null;
  diaChiHv?: null;
};

export type HocVienByIdResponse = {
  hoTenHv: string;
  tenDangNhap: string;
  email: string;
  gioiTinhHv: string;
  diaChiHv: string;
  hinhAnhHv: string;
  ngaySinhHv: string;
  anhHv: string;
};

export type InfoNguoiDung = {
  id: number;
  idGiaoVien?: number;
  idHocVien?: number;
  hoTen: string;
  vaiTro: number;
};

export interface LichHocChiTiet {
  idHv: number;
  hoTenHocVien: string;
  idLop: number;
  idKhoaHoc: number;
  tenKhoaHoc: string;
  idLichHoc: number;
  thu: number;
  gioBatDau: number;
  gioKetThuc: number;
  idLHCT: number;
  ngayHoc: string;
  tieuDeBuoiHoc: string;
  urlBuoiHoc: string;
}

export interface LichHocGiaoVienTuan {
  idGiaoVien: number;
  hoTenGiaoVien: string;
  idLop: number;
  idKhoaHoc: number;
  tenKhoaHoc: string;
  idLichHoc: number;
  thu: number;
  gioBatDau: string;
  gioKetThuc: string;
  idLHCT: number;
  ngayHoc: string;
  tieuDeBuoiHoc: string;
  urlBuoiHoc: string | null;
}

export interface LoaiBaiThi {
  idLoaibaithi: number;
  tenloai?: string;
}

export interface CreateBaiThi {
  tieude: string;
  thoiLuong: number;
  ngayBatDau: Date;
  ngayKetThuc: Date;
  nguoiTao: number;
  id_Lop: number;
  mota: string;
  id_LoaiBaiThi: number;
}

export interface LoaiCauHoi {
  id_LoaiCauHoi?: number;
  tenLoaiCauHoi?: string;
  mota?: string;
}

export interface CreateCauHoi {
  cauHoi?: string;
  idBaiThi?: number;
  idLoaiCauHoi?: number;
  diem?: number;
  mucDo?: string;
}

export interface UpdateCauHoi {
  idCauHoi: number;
  cauHoi?: string;
  idLoaiCauHoi?: number;
  diem?: number;
  mucDo?: string;
}

export interface CreateCauHoiResponse {
  idCauHoi: number;
  cauHoi?: string;
  idBaiThi?: number;
  idLoaiCauHoi?: number;
  diem?: number;
  mucDo?: string;
}

export interface CreatDapAnTracNghiem {
  cauHoi?: number;
  idCauHoi?: number;
  ma?: string;
  isDung?: number;
  cauHoiDapAn?: string;
}

export interface CauHoiByIdBaiThi {
  idCauHoi?: number;
  idBaiThi?: number;
  idLoaiCauHoi?: number;
  cauHoi?: string;
  diem?: number;
  mucDo?: string;
  stt?: number;
  loaiCauHoi?: string;
}

export interface CreateCauHoiCode {
  idCauHoi?: number;
  codeMau?: string;
  ngonNgu?: string;
}

export interface BaithiItem {
  idBaithi: number;
  idLop: number;
  idLoaiBaithi: number | null;
  tenLoai: string | null;
  ngayBatDau: string | null;
  ngayKetThuc: string | null;
  thoiLuong: number;
}

export interface BaithiGroup {
  idKhoaHoc: number | null;
  tenKhoaHoc: string | null;
  baithis: BaithiItem[];
}

export interface BaiThiByIdGiaoVien {
  idBaithi: number;
  idLop: number;
  idLoaiBaiThi: number;
  tenLoai: string;
  ngayBatDau: string;
  ngayKetThuc: string;
  thoiLuong: number;
  tieude: string;
}

export interface LoaiBaiThiLopHoc {
  idBaithi: number;
  idLop: number;
  idKhoahoc: number;
  tenKhoaHoc: string;
  tieude: string;
  loai: null;
  thoiluong: number;
  ngaytao: Date;
  ngayBatDau: Date;
  ngayKetThuc: Date;
}

export interface LoaiBaiThiLopHocByHocVien {
  idBaithi: number;
  idLop: number;
  idKhoahoc: number;
  tenKhoaHoc: string;
  tieude: string;
  thoiluong: number;
  ngaytao: string; // ISO datetime
  ngayBatDau: string; // ISO datetime
  ngayKetThuc: string; // ISO datetime
  trangThaiKetQua: string | null;
  daThi: boolean;
  choPhepThi: boolean;
  mota: string | null;
}

// đáp án
export interface DapAn {
  idDapAn: number;
  idCauHoi: number;
  ma: string;
  isDung: boolean;
  cauHoiDapAn: string;
}

export interface CauHoiCode {
  idCauHoi: number;
  codeMau: string;
  ngonNgu: string;
}

export interface CauHoiByIdBaiThiResponse {
  idCauHoi: number;
  idBaiThi: number;
  idLoaiCauHoi: number;
  loaiCauHoi: string;
  stt: number;
  diem: number;
  mucDo: string;
  cauhoi: string; // HTML string
  dapAns: DapAn[];
  cauHoiCode: CauHoiCode | null;
}

export interface BaiThiByIdBaiThiResponse {
  idBaithi: number;
  tieuDe: string;
  thoiLuong: number;
  moTa: string;
  ngayBatDau: string; // ISO datetime
  ngayKetThuc: string; // ISO datetime

  idLoaiBaithi: number;
  tenLoai: string;

  nguoiTao: number;
  ngayTao: string; // ISO datetime

  idLop: number;
  idKhoaHoc: number;

  siSoHienTai: number;
  siSoToiDa: number;

  ngayKhaiGiang: string; // ISO date
  ngayBatDauLop: string; // ISO date
  ngayKetThucLop: string; // ISO date

  tenKhoaHoc: string;
  hocPhi: number;
  anhDaiDien: string;
}

export interface InsertKetQuaThi {
  idHocVien: number;
  idBaiThi: number;
  lanThi: number;
  thoiGianBatDau: string; // ISO datetime
  thoiGianKetThuc: string; // ISO datetime
  tongDiem: number;
  trangThai: string; // ví dụ: "DaNop", "DangLam"
  trangThaiCham: string; // ví dụ: "ChuaCham", "DaCham"
}

export interface ChiTietDapAnTracNghiem {
  idCauHoi: number;
  dapAnChon: string;
}

export interface ChiTietBaiLamTuLuan {
  idCauHoi: number;
  noiDungTL: string;
}

export interface MarkDiemDanhRequest {
  idHv: number;
  present: boolean;
}

export interface ChiTietDapAnTracNghiemKetQua {
  idDapAn: number;
  ma: string;
  noiDung: string;
  isDung: boolean;
}

export interface ChiTietBaiLamByKetQua {
  idCauHoi: number;
  idLoaiCauHoi: number;
  loaiCauHoi: string;
  stt: number;
  diem: number;
  mucDo: string;
  noiDungCauHoi: string;
  dapAnChon: string | null;
  isDung: boolean | null;
  diemTracNghiem: number | null;
  dapAnTracNghiems: ChiTietDapAnTracNghiemKetQua[] | null;
  noiDungTuLuan: string | null;
  diemGv: number | null;
  nhanXetGv: string | null;
  ngayCham: string | null;
}

export interface UpdateKetQuaThi {
  idKetqua: number;
  thoiGianKetThuc?: string; // ISO datetime
  tongDiem?: number;
  trangThai?: string; // ví dụ: "DANG_NOP", "DangLam"
  trangThaiCham?: string; // ví dụ: "ChuaCham", "DaCham"
}

export interface KetQuaChoGiaoVien {
  idKetqua: number;
  idBaithi: number;
  tieude: string;
  idLop: number;
  tenKhoaHoc: string;
  idHocvien: number;
  tenHocVien: string;
  lanThi: number;
  trangthai: string;
  trangthaiCham: string; // camelCase to match API response
  tongdiem: number;
  ngaythi: string; // ISO datetime
}

export interface KetQuaDaChamItem {
  idKetqua: number;
  idBaithi: number;
  tenBaiThi: string;
  lanThi: number;
  tongDiem: number;
  ngayThi: string; // ISO datetime
  trangThai: string;
  trangThaiCham: string;
}

export interface KetQuaDaChamByHocVien {
  idKhoaHoc: number;
  tenKhoaHoc: string;
  ketQuas: KetQuaDaChamItem[];
}

export interface ThongKeDiemTrungBinhTheoMon {
  idKhoaHoc: number;
  tenKhoaHoc: string;
  diemTrungBinh: number;
  soBaiThi: number;
}

export interface ThongKeDiemTheoThoiGian {
  idBaithi: number;
  tenBaiThi: string;
  ngayThi: string; // ISO datetime
  diem: number;
  monHoc: string;
}

export interface ThongKeTyLeChamDiem {
  tongBaiThi: number;
  soBaiDaCham: number;
  soBaiChoCham: number;
}

export interface ThongKeHocVienResponse {
  diemTrungBinhTheoMon: ThongKeDiemTrungBinhTheoMon[];
  diemTheoThoiGian: ThongKeDiemTheoThoiGian[];
  tyLeChamDiem: ThongKeTyLeChamDiem;
}

export interface ThongKeDiemTrungBinhTheoMonGV {
  idKhoaHoc: number;
  tenKhoaHoc: string;
  diemTrungBinh: number;
  soBaiThiDaCham: number;
}

export interface ThongKeDiemTheoBaiThiGV {
  idBaithi: number;
  tenBaiThi: string;
  tenKhoaHoc: string;
  ngayThiGanNhat: string;
  diemTrungBinh: number;
  soBaiDaCham: number;
}

export interface ThongKeTyLeChamDiemGV {
  tongBaiKetQua: number;
  soBaiDaCham: number;
  soBaiChoCham: number;
}

export interface ThongKeGiaoVienResponse {
  diemTrungBinhTheoMon: ThongKeDiemTrungBinhTheoMonGV[];
  diemTheoBaiThi: ThongKeDiemTheoBaiThiGV[];
  tyLeChamDiem: ThongKeTyLeChamDiemGV;
}

export interface TaiLieuLopHoc {
  idTailieu: number;
  tieudetl: string;
  motatl: string | null;
  urltailieu: string;
  ngaydangtl: string; // ISO datetime
  ngayCapNhat: string; // ISO datetime
  isPublic: boolean;
  idLophoc: number;
  hotengv: string | null;
  soLuotTai: number;
  loaiFile?: string; // để xác định icon (file hoặc video)
}
