import { https } from "../../config/apiService";
import { TechCenterType } from "../../types";
import { Interface } from "../../types";

export const authService = {
  login: (form: TechCenterType.LoginForm) =>
    https.post<Interface.LoginResponse>("Auth/Login", form),

  registerHocVien: (form: TechCenterType.RegisterForm) =>
    https.post<Interface.Response<Interface.RegisterResponse>>(
      "Auth/CreateTaiKhoanHocVien",
      form
    ),


  registerGiaoVien: (form: TechCenterType.RegisterForm) =>
    https.post<Interface.Response<Interface.RegisterResponse>>(
      "Auth/CreateTaiKhoanGiaoVien",
      form
    ),

  getInfoNguoiDung: async (idTaiKhoan: number, vt: number) => {
    const res = await https.get<Interface.Response<Interface.InfoNguoiDung>>(
      `Auth/GetInfoNguoiDung`,
      { params: { idTaiKhoan, vt } }
    );
    return res;
  },
};
