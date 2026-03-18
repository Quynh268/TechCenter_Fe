import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { loginThunk, getInfoNguoiDung, getHocVienThunk } from "./authThunk";
import { Interface } from "../../../types";

export interface AuthState {
  user: Interface.User | any;
  token: string | any;
  loading: boolean;
  error: string | any;
  infoNguoiDung: Interface.InfoNguoiDung | any;
  hocVien: Interface.HocVienResponse | any;
}

// Khôi phục user và token từ cookie khi khởi động app
const getInitialState = (): AuthState => {
  const userCookie = Cookies.get("user");

  if (userCookie) {
    try {
      const parsed = JSON.parse(userCookie);

      return {
        user: parsed.idTaiKhoan
          ? {
              idTaikhoan: parsed.idTaiKhoan,
              tendangnhap: parsed.tendangnhap || "",
              vaiTro: parsed.vaiTro,
            }
          : null,
        token: parsed.token || null,
        loading: false,
        error: null,
        infoNguoiDung: null,
        hocVien: null,
      };
    } catch {
      return {
        user: null,
        token: null,
        loading: false,
        error: null,
        infoNguoiDung: null,
        hocVien: null,
      };
    }
  }

  return {
    user: null,
    token: null,
    loading: false,
    error: null,
    infoNguoiDung: null,
    hocVien: null,
  };
};

const initialState: AuthState = getInitialState();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.hocVien = null;
      Cookies.remove("user");
    },

    setUser: (state, action) => {
      state.loading = false;
      // Gán state
      state.user = action.payload.user || null;
      state.token = action.payload.token || null;

      // Nếu có token thì mới lưu cookie
      if (action.payload.token && action.payload.user) {
        const { idTaikhoan, tendangnhap, vaiTro } = action.payload.user;
        Cookies.set(
          "user",
          JSON.stringify({
            token: action.payload.token,
            idTaiKhoan: idTaikhoan,
            tendangnhap: tendangnhap,
            vaiTro: vaiTro,
          }),
          { expires: 7 }
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        if (action.payload.token) {
          Cookies.set(
            "user",
            JSON.stringify({
              token: action.payload.token,
              idTaiKhoan: action.payload.user?.idTaikhoan,
              tendangnhap: action.payload.user.tendangnhap,
              vaiTro: action.payload.user.vaiTro,
            }),
            { expires: 7 }
          );
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(getInfoNguoiDung.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInfoNguoiDung.fulfilled, (state, action) => {
        state.loading = false;
        state.infoNguoiDung = action.payload;
      })
      .addCase(getInfoNguoiDung.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
     
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
