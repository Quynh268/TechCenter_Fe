import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getInfoNguoiDungGiaoVien } from "../store/features/authGiaoVien/authGiaoVienThunk";
import { Interface } from "../types";

type UseInfoNguoiDungGiaoVienReturn = {
  infoNguoiDung: Interface.InfoNguoiDung | null;
};

export const useInfoNguoiDungGiaoVien = (): UseInfoNguoiDungGiaoVienReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((s: RootState) => s.authGiaoVienReducer.user);
  const info = useSelector(
    (s: RootState) => s.authGiaoVienReducer.infoNguoiDung
  );
  const loading = useSelector((s: RootState) => s.authGiaoVienReducer.loading);
  useEffect(() => {
    if (!user?.idTaikhoan) return;
    const already = info && (info.idTaiKhoan ?? info.idTaikhoan);
    if (!already && !loading) {
      dispatch(
        getInfoNguoiDungGiaoVien({
          idTaiKhoan: user.idTaikhoan,
          vaiTro: user.vaiTro,
        })
      );
    }
  }, [user?.idTaikhoan]);

  return { infoNguoiDung: info };
};
