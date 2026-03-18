import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const baiThiService = {
  createBaiThi: async (form: Interface.CreateBaiThi) =>
    https.post<number>("BaiThi/CreateBaiThi", form),

  getBaiThiIdHocVien: async (idGiaoVien: number) => {
    const res = await https.get<Interface.BaithiGroup[]>(
      "BaiThi/GetBaithiByGiaoVien",
      { params: { idGiaoVien } }
    );
    return res;
  },

  getLoaiBaiThiLopHoc: async (idLop: number, hocVien: number) => {
    const res = await https.get<Interface.LoaiBaiThiLopHocByHocVien[]>(
      "BaiThi/GetLoaiBaiThiByLopIdIDHocVien",
      { params: { idLop, hocVien } }
    );
    return res;
  },

  getInfoLopByIdBaiThi: async (idBaithi: number) => {
    const res = await https.get<Interface.BaiThiByIdBaiThiResponse>(
      "BaiThi/GetInfoLopByIdBaiThi",
      { params: { idBaithi } }
    );
    return res;
  },
};
