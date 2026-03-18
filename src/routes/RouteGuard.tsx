import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { JSX } from "react";

interface RouteGuardProps {
  element: JSX.Element;
  isAuth?: boolean; // Route có yêu cầu đăng nhập không
  redirectPath?: string; // Nếu chưa login thì điều hướng về đâu
  // roles?: string[]; // (Tùy chọn) kiểm tra quyền
}

export default function RouteGuard({
  element,
  isAuth = false,
  redirectPath = "/auth/login",
}: //roles,
  RouteGuardProps) {
  // Check cookie học viên
  const userCookie = Cookies.get("user");
  // Check cookie giáo viên
  const userGiaoVienCookie = Cookies.get("userGiaoVien");
  
  let user: any = null;
  let token = "";

  // Ưu tiên check cookie học viên trước
  if (userCookie) {
    try {
      const parsed = JSON.parse(userCookie);
      token = parsed.token || "";
      user = parsed.user || parsed; // tuỳ backend
    } catch {
      token = "";
    }
  }
  
  // Nếu chưa có token từ cookie học viên, check cookie giáo viên
  if (!token && userGiaoVienCookie) {
    try {
      const parsed = JSON.parse(userGiaoVienCookie);
      token = parsed.token || "";
      user = parsed.user || parsed;
    } catch {
      token = "";
    }
  }

  // ❌ Nếu route yêu cầu đăng nhập mà chưa có token
  if (isAuth && !token) {
    return <Navigate to={redirectPath} replace />;
  }

  return element;
}
