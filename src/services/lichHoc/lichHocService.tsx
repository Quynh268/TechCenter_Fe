import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const lichHocService = {
  getLichHocChiTietByHocVienTheoTuan: async (
    idHocVien: number,
    tuNgay: string,
    denNgay: string
  ) => {
    const res = await https.get<Interface.LichHocChiTiet[]>(
      "LichHoc/GetLichHocChiTietByHocVienTheoTuan",
      { params: { idHocVien, tuNgay, denNgay } }
    );
    return res;
  },
  getLichHocGiaoVienTheoTuan: async (
    idGiaoVien: number,
    tuNgay: string,
    denNgay: string
  ) => {
    const res = await https.get<Interface.LichHocGiaoVienTuan[]>(
      "LichHoc/GiaoVienTuan",
      { params: { idGiaoVien, tuNgay, denNgay } }
    );
    return res;
  },
  updateUrlBuoiHoc: async (idLhct: number, urlBuoiHoc?: string) => {
    const res = await https.put<Interface.Response<any>>(
      "LichHoc/UpdateUrlBuoiHoc",
      urlBuoiHoc ? { urlBuoiHoc } : {},
      { params: { idLhct } }
    );
    return res;
  },
};
