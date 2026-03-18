import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const cauHoiService = {
  getAllLoaiCauHoi: async () =>
    https.get<Interface.LoaiCauHoi[]>("CauHoi/GetAllLoaiCauHoi"),

  getCauHoiByIdBaiThi: async (idBaiThi: number) =>
    https.get<Interface.CauHoiByIdBaiThi[]>(
      `CauHoi/GetAllCauHoiByIdBaiThi?idBaiThi=${idBaiThi}`
    ),

  InsertCauHoi: async (data: Interface.CreateCauHoi) =>
    https.post<Interface.CreateCauHoiResponse>("CauHoi/InsertCauHoi", data),

  UpdateCauHoi: async (data: Interface.UpdateCauHoi) =>
    https.put<Interface.UpdateCauHoi>("CauHoi/UpdateCauHoi", data),

  InsertCauHoiTracNghiem: async (data: Interface.CreatDapAnTracNghiem[]) =>
    https.post<Interface.CreatDapAnTracNghiem>("CauHoi/InsertDapAn", data),

  InsertCauHoiCode: async (data: Interface.CreateCauHoiCode) =>
    https.post<Interface.CreateCauHoiCode>("CauHoi/InsertCauHoiCode", data),

  getCauHoiFullByBaiThi: async (idBaiThi: number) =>
    https.get<Interface.CauHoiByIdBaiThiResponse[]>(
      `BaiThi/GetCauHoiFullByBaiThi?idBaiThi=${idBaiThi}`
    ),
};
