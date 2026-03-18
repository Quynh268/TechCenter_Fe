import { Link } from "react-router-dom";
import FormLoginGiaoVien from "./FormLoginGiaoVien";
import { PATH } from "../../../routes/path";

const LoginGiaoVien = () => {
  return (
    <div className="bg-white rounded-xl shadow-md px-8 py-8 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6 text-black">
        Đăng nhập giáo viên
      </h2>

      <FormLoginGiaoVien />
      <div className="text-sm text-center text-gray-500 mb-2">
        Bạn chưa có tài khoản?
        {/* chuyển hướng sang đăng ký giáo viên nếu có */}
        <Link
          to="/auth/register"
          className="text-[#2046b3] cursor-pointer hover:underline"
        >
          Tạo một tài khoản mới
        </Link>
      </div>
      <div className="flex items-center my-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="mx-2 text-gray-400 text-xs">Hoặc</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <div className="flex gap-3">
        <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2 text-gray-700 bg-white hover:bg-gray-50">
          <svg
            width="20"
            height="20"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_17_40)">
              <path
                d="M47.5 24.5C47.5 22.5 47.3 20.7 47 19H24V29.5H37.5C36.8 33.1 34.2 36.1 30.7 37.9V44H38.2C43.1 39.5 47.5 32.7 47.5 24.5Z"
                fill="#4285F4"
              />
              <path
                d="M24 48C30.6 48 36.2 45.7 40.2 42.1L32.7 36C30.6 37.3 27.7 38.2 24 38.2C17.7 38.2 12.2 33.9 10.3 28.3H2.6V34.6C6.6 42.1 14.7 48 24 48Z"
                fill="#34A853"
              />
              <path
                d="M10.3 28.3C9.7 26.6 9.4 24.8 9.4 23C9.4 21.2 9.7 19.4 10.3 17.7V11.4H2.6C0.9 14.6 0 18.1 0 21.7C0 25.3 0.9 28.8 2.6 32L10.3 28.3Z"
                fill="#FBBC05"
              />
              <path
                d="M24 9.8C27.9 9.8 31.1 11.1 33.3 13.1L40.4 6C36.2 2.3 30.6 0 24 0C14.7 0 6.6 5.9 2.6 13.4L10.3 17.7C12.2 12.1 17.7 9.8 24 9.8Z"
                fill="#EA4335"
              />
            </g>
            <defs>
              <clipPath id="clip0_17_40">
                <rect width="48" height="48" fill="white" />
              </clipPath>
            </defs>
          </svg>
          Google
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2 text-gray-700 bg-white hover:bg-gray-50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 12a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 7.5v.008M12 16.5v.008M7.5 12h.008M16.5 12h.008M9.75 9.75l.008.008M14.25 14.25l.008.008M9.75 14.25l.008-.008M14.25 9.75l.008-.008"
            />
          </svg>
          Qrcode
        </button>
      </div>
      <div className="text-center mt-4">
        <Link
          to={`${PATH.AUTH.ROOT}/${PATH.AUTH.LOGIN}`}
          className="text-sm text-[#2046b3] hover:underline"
        >
          Đăng nhập với tài khoản học viên
        </Link>
      </div>
    </div>
  );
};

export default LoginGiaoVien;

