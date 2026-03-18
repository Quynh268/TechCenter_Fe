import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaInfoCircle } from "react-icons/fa";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppDispatch, RootState } from "../../../../store";
import { loginGiaoVienThunk } from "../../../../store/features/authGiaoVien/authGiaoVienThunk";
import { TechCenterType } from "../../../../types";
import { PATH } from "../../../../routes/path";

const FormLoginGiaoVien = () => {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { error, loading, token, user } = useSelector(
    (state: RootState) => state.authGiaoVienReducer
  );

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    // đăng nhập thành công
    if (token && user) {
      // Redirect đến dashboard giáo viên
      navigate(`${PATH.GIAOVIEN.ROOT}/${PATH.GIAOVIEN.DASHBOARD}`, {
        replace: true,
      });
    }
  }, [token, user, navigate]);

  useEffect(() => {
    // xử lý đăng nhập thất bại
    if (error) {
      toast.error(error, { position: "top-right" });
    }
  }, [error]);

  const onSubmit = (data: TechCenterType.LoginForm) => {
    dispatch(loginGiaoVienThunk(data));
  };

  // ui login
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit as any)}>
        <input
          {...register("tendangnhap", {
            required: "Tên đăng nhập là bắt buộc",
          })}
          type="text"
          placeholder="Nhập số điện thoại, email hoặc tên đăng nhập"
          className="mt-2.5 mb-1.5  w-full px-4 py-3 border text-black border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
        {errors.tendangnhap?.message && (
          <div className="flex items-center gap-2 mt-1 bg-red-50 border border-red-200 text-[#dc2626] text-xs rounded px-2 py-1">
            <FaInfoCircle />
            <span>
              {typeof errors.tendangnhap.message === "string"
                ? errors.tendangnhap.message
                : ""}
            </span>
          </div>
        )}
        <div className="relative">
          <input
            {...register("matkhau", {
              required: "Mật khẩu là bắt buộc",
              minLength: { value: 6, message: "Ít nhất 6 ký tự" },
            })}
            type={showPassword ? "text" : "password"}
            placeholder="Mật khẩu"
            className=" mt-2.5 mb-1.5  w-full px-4 py-3 text-black border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            type="button"
            className="cursor-pointer absolute right-3 top-0 bottom-0 my-auto flex items-center h-full text-gray-400 hover:text-gray-600"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
            style={{ padding: 0 }}
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </button>
        </div>

        {errors.matkhau?.message && (
          <div className="flex items-center gap-2 mt-1 bg-red-50 border border-red-200 text-[#dc2626] text-xs rounded px-2 py-1">
            <FaInfoCircle />
            <span>
              {typeof errors.matkhau.message === "string"
                ? errors.matkhau.message
                : ""}
            </span>
          </div>
        )}

        <div className="flex justify-between items-center mt-2 mb-4">
          <span className="text-sm text-gray-500 cursor-pointer hover:underline">
            Quên mật khẩu?
          </span>
        </div>
        <button
          type="submit"
          className={`cursor-pointer w-full bg-[#2046b3] hover:bg-[#183a8a] text-white font-semibold py-2 rounded-lg transition mb-2 flex items-center justify-center ${
            loading ? "opacity-70 !cursor-no-drop" : ""
          }`}
          disabled={loading}
        >
          {loading ? (
            <span className="mr-2 inline-block animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
          ) : null}
          Đăng nhập
        </button>
      </form>
    </>
  );
};
export default FormLoginGiaoVien;
