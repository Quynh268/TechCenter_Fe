import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import authGiaoVienReducer from "./features/authGiaoVien/authGiaoVienSlice";
import ketQuaThiReducer from "./features/ketQuaThi/ketQuaThiSlice";

export const store = configureStore({
  reducer: {
    authReducer: authReducer,
    authGiaoVienReducer: authGiaoVienReducer,
    ketQuaThiReducer: ketQuaThiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
