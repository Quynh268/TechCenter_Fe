import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getInfoNguoiDung } from "../store/features/auth/authThunk";
import { Interface } from "../types";

type UseInfoNguoiDungReturn = {
  infoNguoiDung: Interface.InfoNguoiDung | null;
};

export const useInfoNguoiDung = (): UseInfoNguoiDungReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((s: RootState) => s.authReducer.user);
  const info = useSelector((s: RootState) => s.authReducer.infoNguoiDung);
  const loading = useSelector((s: RootState) => s.authReducer.loading);
  useEffect(() => {
    if (!user?.idTaikhoan) return;
    const already = info && (info.idTaiKhoan ?? info.idTaikhoan);
    if (!already && !loading) {
      dispatch(
        getInfoNguoiDung({ idTaiKhoan: user.idTaikhoan, vaiTro: user.vaiTro })
      );
    }
  }, [user?.idTaikhoan]);

  return { infoNguoiDung: info };
};
