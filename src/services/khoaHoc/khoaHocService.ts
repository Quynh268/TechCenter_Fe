import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const khoaHocService = {
  getAllKhoaHoc: async () => {
    const res = await https.get<
      Interface.Response<Interface.KhoaHocResponse[]>
    >(`KhoaHoc/GetAllKhoaHoc`);
    return res;
  },

  getKhoaHocById: async (id: string) => {
    const res = await https.get<Interface.KhoaHocResponse>(
      `KhoaHoc/GetKhoaHocByID`,
      { params: { id } }
    );
    return res;
  },

  getKhoaHocByHocVienId: async (idHocVien: number) => {
    const res = await https.get<Interface.KhoaHocResponse[]>(
      `KhoaHoc/GetKhoaHocByHocVien`,
      { params: { idHocVien } }
    );
    return res;
  },
};
