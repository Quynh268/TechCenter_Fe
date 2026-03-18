import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const diemDanhService = {
  markDiemDanh: async (idLhct: number, data: Interface.MarkDiemDanhRequest) => {
    const res = await https.post<Interface.Response<any>>(
      `DiemDanh/1hct/${idLhct}/mark`,
      data
    );
    return res;
  },
  bulkMarkDiemDanh: async (idLhct: number, idHocVienList: number[]) => {
    const res = await https.post<Interface.Response<any>>(
      `DiemDanh/lhct/${idLhct}/bulk`,
      idHocVienList
    );
    return res;
  },
};
