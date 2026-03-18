import { createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../../services/auth/authService";
import { hocVienService } from "../../../services/hocvien/hocvienService";
import * as TechCenterType from "../../../types/techcenter";

export const loginThunk = createAsyncThunk(
  "auth/loginUser",
  async (form: TechCenterType.LoginForm, { rejectWithValue }) => {
    try {
      const res = await authService.login(form);
      console.log("ss", res.data);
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

export const registerHocVienThunk = createAsyncThunk(
  "auth/registerHocVien",
  async (form: TechCenterType.RegisterForm, { rejectWithValue }) => {
    try {
      const res = await authService.registerHocVien(form);
      return res.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Đăng ký thất bại, vui lòng thử lại";
      return rejectWithValue(message);
    }
  }
);

export const getHocVienThunk = createAsyncThunk(
  "auth/getHocVien",
  async (idTaiKhoan: number, { rejectWithValue }) => {
    try {
      const res = await hocVienService.getHocVienByIdTaiKhoan(idTaiKhoan);
      return res.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Lấy thông tin học viên thất bại";
      return rejectWithValue(message);
    }
  }
);

export const getInfoNguoiDung = createAsyncThunk(
  "auth/getInfoNguoiDung",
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
