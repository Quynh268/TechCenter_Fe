import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const thongKeService = {
  thongKeHocVien: async (
    idHocVien: number
  ): Promise<Interface.Response<Interface.ThongKeHocVienResponse>> => {
    const res = (await https.get("ThongKe/ThongKeHocVien", {
      params: { idHocVien },
    })) as Interface.Response<Interface.ThongKeHocVienResponse>;

    return res;
  },

  thongKeGiaoVien: async (
    idGiaoVien: number
  ): Promise<Interface.Response<Interface.ThongKeGiaoVienResponse>> => {
    const res = (await https.get("ThongKe/ThongKeGiaoVien", {
      params: { idGiaoVien },
    })) as Interface.Response<Interface.ThongKeGiaoVienResponse>;

    return res;
  },
};
