import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const dangKyLopService = {
  dangKyLop: async (form: Interface.DangKyHocForm) =>
    https.post<Interface.DangKyHocForm>(
      "DangKyLop/CreateDangKyLopHocVien",
      form
    ),

  // Lấy danh sách khóa học đã đăng ký của học viên
  getKhoaHocByHocVien: async (idHV: number) => {
    const res = await https.get<
      Interface.Response<Interface.KhoaHocDaDangKy[]>
    >(`DangKyLop/GetDangKyByHocVien/${idHV}`);
    return res.data;
  },
};
