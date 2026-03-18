import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const ketQuaThiService = {
  insertKetQuaThi: async (form: Interface.InsertKetQuaThi) =>
    https.post<Interface.InsertKetQuaThi>("KetQuaThi/InsertKetQuaThi", form),

  insertChiTietDapAnTracNghiem: async (
    idKetQua: number,
    data: Interface.ChiTietDapAnTracNghiem[]
  ) =>
    https.post<Interface.ChiTietDapAnTracNghiem[]>(
      "KetQuaThi/InsertChiTietDapAnTracNghiem",
      data,
      { params: { idKetQua } }
    ),

  insertChiTietBaiLamTuLuan: async (
    idKetQua: number,
    data: Interface.ChiTietBaiLamTuLuan[]
  ) =>
    https.post<Interface.ChiTietBaiLamTuLuan[]>(
      "KetQuaThi/InsertChiTietBaiLamTuLuan",
      data,
      { params: { idKetQua } }
    ),

  updateKetQuaThi: async (form: Interface.UpdateKetQuaThi) =>
    https.put<Interface.UpdateKetQuaThi>(
      "KetQuaThi/UpdateKetQuaThiAsync",
      form
    ),

  getKetQuaChoGiaoVien: async (idGiaoVien: number) => {
    const res = await https.get<
      Interface.Response<Interface.KetQuaChoGiaoVien[]>
    >("KetQuaThi/GetKetQuaChoGiaoVien", { params: { idGiaoVien } });
    return res;
  },

  getChiTietBaiLamByKetQua: async (idKetQua: number) => {
    const res = await https.get<
      Interface.Response<Interface.ChiTietBaiLamByKetQua[]>
    >("KetQuaThi/GetChiTietBaiLamByKetQua", { params: { idKetQua } });
    return res;
  },

  getKetQuaDaChamByHocVien: async (idHocVien: number) => {
    const res = await https.get<
      Interface.Response<Interface.KetQuaDaChamByHocVien[]>
    >("KetQuaThi/GetKetQuaDaChamByHocVien", { params: { idHocVien } });
    return res;
  },
};
