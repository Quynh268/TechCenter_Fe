import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const tailieuService = {
  getTaiLieuByIdHocVien: async (idHocVien: number) => {
    const res = await https.get<Interface.Response<any[]>>(
      "TaiLieu/GetTaiLieuByIdHocVien",
      { params: { idHocVien } }
    );
    return res.data;
  },
  getTaiLieuByIdLopHoc: async (idLopHoc: number) => {
    const res = await https.get<Interface.Response<Interface.TaiLieuLopHoc[]>>(
      "TaiLieu/GetTaiLieuByIdLopHoc",
      { params: { idLopHoc } }
    );
    return res.data;
  },
  getTaiLieuByLop: async (idLophoc: number) => {
    const res = await https.get<Interface.Response<Interface.TaiLieuLopHoc[]>>(
      "TaiLieu/GetTaiLieuByLop",
      { params: { idLophoc } }
    );
    return res.data;
  },
  insertTaiLieu: async (formData: FormData, idLopHoc?: number) => {
    const res = await https.post<Interface.Response<any>>(
      "TaiLieu/InsertTaiLieu",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        params: {
          idLophoc: idLopHoc,
        },
      }
    );
    return res;
  },
};
