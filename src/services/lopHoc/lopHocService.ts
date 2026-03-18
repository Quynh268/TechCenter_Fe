import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const lopHocService = {
  getAllLopHocByIdKhoaHoc: async (idKhoaHoc: string) => {
    const res = await https.get<Interface.LopHocResponse[]>(
      "LopHoc/GetLopHocByKhoaHoc",
      { params: { idKhoaHoc } }
    );
    return res;
  },

  getAllLopHocByIdGiaoVien: async (idGiaoVien: number) => {
    const res = await https.get<Interface.LopHocResponseByIdGiaoVien[]>(
      "LopHoc/GetLopHocByGiaoVien",
      { params: { idGiaoVien } }
    );
    return res;
  },
  getDanhSachHocVienByIdLopHoc: async (idLophoc: number) => {
    const res = await https.get<Interface.HocVienResponse[]>(
      "LopHoc/GetHocVienByLop",
      { params: { idLophoc } }
    );
    return res;
  },

  getDanhSachLopHocByIdHocVien: async (idHocVien: number) => {
    const res = await https.get<Interface.LopHocResponseByIdHocVien[]>(
      "LopHoc/GetLopHocByHocVien",
      { params: { idHocVien } }
    );
    return res;
  },
};
