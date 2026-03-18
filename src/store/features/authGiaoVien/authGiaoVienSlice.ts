import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import {
  loginGiaoVienThunk,
  getInfoNguoiDungGiaoVien,
} from "./authGiaoVienThunk";
import { Interface } from "../../../types";

export interface AuthGiaoVienState {
  user: Interface.User | any;
  token: string | any;
  loading: boolean;
  error: string | any;
  infoNguoiDung: Interface.InfoNguoiDung | any;
}

// Khôi phục user và token từ cookie khi khởi động app
const getInitialState = (): AuthGiaoVienState => {
  const userCookie = Cookies.get("userGiaoVien");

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
      };
    } catch {
      return {
        user: null,
        token: null,
        loading: false,
        error: null,
        infoNguoiDung: null,
      };
    }
  }

  return {
    user: null,
    token: null,
    loading: false,
    error: null,
    infoNguoiDung: null,
  };
};

const initialState: AuthGiaoVienState = getInitialState();

const authGiaoVienSlice = createSlice({
  name: "authGiaoVien",
  initialState,
  reducers: {
    logoutGiaoVien: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove("userGiaoVien");
    },

    setUserGiaoVien: (state, action) => {
      state.loading = false;
      // Gán state
      state.user = action.payload.user || null;
      state.token = action.payload.token || null;

      // Nếu có token thì mới lưu cookie
      if (action.payload.token && action.payload.user) {
        const { idTaikhoan, tendangnhap, vaiTro } = action.payload.user;
        Cookies.set(
          "userGiaoVien",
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
      // Login Giáo viên
      .addCase(loginGiaoVienThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginGiaoVienThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        if (action.payload.token) {
          Cookies.set(
            "userGiaoVien",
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
      .addCase(loginGiaoVienThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(getInfoNguoiDungGiaoVien.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInfoNguoiDungGiaoVien.fulfilled, (state, action) => {
        state.loading = false;
        state.infoNguoiDung = action.payload;
      })
      .addCase(getInfoNguoiDungGiaoVien.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logoutGiaoVien, setUserGiaoVien } = authGiaoVienSlice.actions;
export default authGiaoVienSlice.reducer;
