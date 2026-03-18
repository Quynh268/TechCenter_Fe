import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaChalkboardTeacher, FaInfoCircle } from "react-icons/fa";
import { FaRegEye, FaRegEyeSlash, FaUser } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { authService } from "../../../../services/auth/authService";
import { TechCenterType } from "../../../../types";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../store";
import { setUser } from "../../../../store/features/auth/authSlice";

const FormRegister = () => {
  const [activeTab, setActiveTab] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  //  logic xử lý tạo tài khoản
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const mutationRegisterHocVien = useMutation({
    mutationFn: async (data: TechCenterType.RegisterForm) => {
      const res = await authService.registerHocVien(data);
      return res;
    },
    onSuccess: (res) => {
      const status = res?.status ?? (res && (res as any).statusCode);
      if (status === 201 || status === 200) {
        dispatch(setUser(res.data));
        toast.success("Đăng ký thành công! Đang chuyển hướng...");
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 2000);
      } else {
        toast.success("Đăng ký hoàn tất.", { position: "top-right" });
      }
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Lỗi mạng hoặc server";
      toast.error(message, { position: "top-right" });
      console.error("Lỗi mạng hoặc server:", error?.response?.data || error);
    },
  });

  // const mutationRegisterGiaoVien = useMutation({
  //   mutationFn: async (data: TechCenterType.RegisterForm) => {
  //     const res = await authService.registerGiaoVien(data);
  //     return res;
  //   },
  //   onSuccess: (res) => {
  //     const status = res?.status ?? (res && (res as any).statusCode);
  //     if (status === 201 || status === 200) {
  //       dispatch(setUser(res.data));
  //       toast.success("Đăng ký thành công! Đang chuyển hướng...");
  //       setTimeout(() => {
  //         navigate("/", { replace: true });
  //       }, 2000);
  //     } else {
  //       toast.success("Đăng ký hoàn tất.", { position: "top-right" });
  //     }
  //   },
  //   onError: (error: any) => {
  //     const message =
  //       error?.response?.data?.message ||
  //       error?.message ||
  //       "Lỗi mạng hoặc server";
  //     toast.error(message, { position: "top-right" });
  //     console.error("Lỗi mạng hoặc server:", error?.response?.data || error);
  //   },
  // });

  const onSubmit = (data: TechCenterType.RegisterForm) => {
    if (activeTab === "student") {
      // tạo tài khoản  học viên
      mutationRegisterHocVien.mutate({
        hoten: data.hoten,
        email: data.email,
        tendangnhap: data.tendangnhap,
        matkhau: data.matkhau,
      });
    } else {
      // mutationRegisterGiaoVien.mutate({
      //   hoten: data.hoten,
      //   email: data.email,
      //   tendangnhap: data.tendangnhap,
      //   matkhau: data.matkhau,
      // });
    }
  };

  // end  logic xử lý tạo tài khoản

  return (
    <div>
      <ToastContainer />
      <div className="flex w-full mb-4">
        <button
          className={`w-1/2 cursor-pointer flex items-center justify-center gap-2 pb-2 text-base font-medium transition-colors border-b-2
              ${
                activeTab === "student"
                  ? "text-[#2046b3] border-[#2046b3] bg-white"
                  : "text-gray-400 border-transparent bg-transparent"
              }
            `}
          onClick={() => setActiveTab("student")}
        >
          <FaUser className="inline-block" /> Học sinh
        </button>
        <button
          className={`w-1/2 cursor-pointer flex items-center justify-center gap-2 pb-2 text-base font-medium transition-colors border-b-2
              ${
                activeTab === "teacher"
                  ? "text-[#2046b3] border-[#2046b3] bg-white"
                  : "text-gray-400 border-transparent bg-transparent"
              }
            `}
          onClick={() => setActiveTab("teacher")}
        >
          <FaChalkboardTeacher className="inline-block" /> Giáo viên
        </button>
      </div>
      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-3">
        <input
          {...register("hoten", { required: "Họ tên là bắt buộc" })}
          type="text"
          placeholder="Họ tên"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
        />
        {errors.hoten?.message && (
          <div className="flex items-center gap-2 mt-1 bg-red-50 border border-red-200 text-[#dc2626] text-xs rounded px-2 py-1">
            <FaInfoCircle />
            <span>
              {typeof errors.hoten.message === "string"
                ? errors.hoten.message
                : ""}
            </span>
          </div>
        )}
        <input
          {...register("email", {
            required: "Email là bắt buộc",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email không hợp lệ",
            },
          })}
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
        />
        {errors.email?.message && (
          <div className="flex items-center gap-2 mt-1 bg-red-50 border border-red-200 text-[#dc2626] text-xs rounded px-2 py-1">
            <FaInfoCircle />
            <span>
              {typeof errors.email.message === "string"
                ? errors.email.message
                : ""}
            </span>
          </div>
        )}
        <input
          {...register("tendangnhap", {
            required: "Tên đăng nhập là bắt buộc",
          })}
          type="text"
          placeholder="Tên đăng nhập"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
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
              minLength: { value: 6, message: "Mật khẩu tối thiểu 6 ký tự" },
            })}
            type={showPassword ? "text" : "password"}
            placeholder="Mật khẩu"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
          />
          <button
            type="button"
            className="absolute right-3 top-0 bottom-0 my-auto flex items-center h-full text-gray-400 hover:text-gray-600"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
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
        <div className="relative">
          <input
            {...register("repassword", {
              required: "Vui lòng nhập lại mật khẩu",
              validate: (value) =>
                value === getValues("matkhau") ||
                "Mật khẩu nhập lại không khớp",
            })}
            type={showPassword ? "text" : "password"}
            placeholder="Nhập lại mật khẩu"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
          />
          <button
            type="button"
            className="absolute right-3 top-0 bottom-0 my-auto flex items-center h-full text-gray-400 hover:text-gray-600"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </button>
        </div>
        {errors.repassword?.message && (
          <div className="flex items-center gap-2 mt-1 bg-red-50 border border-red-200 text-[#dc2626] text-xs rounded px-2 py-1">
            <FaInfoCircle />
            <span>
              {typeof errors.repassword.message === "string"
                ? errors.repassword.message
                : ""}
            </span>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-2 my-3">
          Bằng cách ấn vào nút "Đăng ký", tôi đồng ý với{" "}
          <a href="#" className="text-[#2046b3] underline">
            Điều Khoản Sử Dụng
          </a>
          và
          <a href="#" className="text-[#2046b3] underline">
            Chính Sách Bảo Mật
          </a>
          của AZOTA.
        </p>
        <button
          type="submit"
          className={`cursor-pointer w-full bg-[#2046b3] hover:bg-[#183a8a] text-white font-semibold py-2 rounded-lg transition mb-2 flex items-center justify-center ${
            mutationRegisterHocVien.isPending
              ? "opacity-70 !cursor-no-drop"
              : ""
          }`}
          disabled={mutationRegisterHocVien.isPending}
        >
          {mutationRegisterHocVien.isPending ? (
            <span className="mr-2 inline-block animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
          ) : null}
          Đăng ký
        </button>
      </form>
    </div>
  );
};

export default FormRegister;
