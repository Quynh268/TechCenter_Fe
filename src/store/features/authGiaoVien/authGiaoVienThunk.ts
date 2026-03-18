import { createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../../services/auth/authService";
import * as TechCenterType from "../../../types/techcenter";

export const loginGiaoVienThunk = createAsyncThunk(
  "authGiaoVien/loginGiaoVien",
  async (form: TechCenterType.LoginForm, { rejectWithValue }) => {
    try {
      const res = await authService.login(form);
      // Kiểm tra vaiTro, chỉ cho phép giáo viên (vaiTro = 1) đăng nhập
      if (res.data.user.vaiTro !== 1) {
        return rejectWithValue(
          "Tài khoản này không phải là tài khoản giáo viên"
        );
      }
      return res.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Đăng nhập thất bại, vui lòng thử lại";
      return rejectWithValue(message);
    }
  }
);

export const getInfoNguoiDungGiaoVien = createAsyncThunk(
  "authGiaoVien/getInfoNguoiDungGiaoVien",
  async (
    { idTaiKhoan, vaiTro }: { idTaiKhoan: number; vaiTro: number },
    { rejectWithValue }
  ) => {
    try {
      const res = await authService.getInfoNguoiDung(idTaiKhoan, vaiTro);
      return res.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Lấy thông tin người dùng thất bại";
      return rejectWithValue(message);
    }
  }
);
