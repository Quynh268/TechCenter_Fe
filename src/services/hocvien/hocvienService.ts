import { https } from "../../config/apiService";
import { Interface } from "../../types";

export const hocVienService = {
  // Lấy thông tin học viên by idHocVien
  getHocVienByIdTaiKhoan: async (idTaiKhoan: number) => {
    const res = await https.get<Interface.Response<Interface.HocVienResponse>>(
      `HocVien/GetHocVienByIdTaiKhoan`,
      { params: { idTaiKhoan } }
    );
    return res.data;
  },

  getHocVienById: async (idHocVien: number) => {
    const res = await https.get<Interface.HocVienByIdResponse>(
      `HocVien/getHocVienById`,
      { params: { idHocVien } }
    );
    return res.data;
  },

  updateHocVien: async (payload: FormData) => {
    const res = await https.put(`HocVien/UpdateHocVien`, payload, {
      headers: {    
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  },
};
