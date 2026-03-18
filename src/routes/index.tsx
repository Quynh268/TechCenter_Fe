import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/ui/Layout";
import LayoutAuth from "../components/ui/LayoutAuth";
import Login from "../pages/Auth/Login";
import LoginGiaoVien from "../pages/Auth/LoginGiaoVien";
import Register from "../pages/Auth/Register";
import { appRoutes } from "./appRoutes";
import RouteGuard from "./RouteGuard";
import { hocVienRoutes } from "./hocVienRoutes";
import LayoutHocVien from "../components/ui/LayoutHocVien";
import { PATH } from "../routes/path";
import LayoutGiaoVien from "../components/ui/LayoutGiaoVien";
import { giaoVienRoutes } from "./giaoVienRoutes";
import LamBaiThi from "../pages/HocVien/LopHoc/ChiTietLopHoc_HocVien/BaiThi/LamBaiThi";

const withGuards = (routes: any[]) =>
  routes.map(({ isAuth, redirectPath, element, ...rest }) => ({
    ...rest,
    element: (
      <RouteGuard
        isAuth={isAuth}
        redirectPath={redirectPath}
        element={element}
      />
    ),
  }));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: withGuards(appRoutes),
  },

  {
    path: PATH.HOCVIEN.ROOT,
    element: <LayoutHocVien />,
    children: withGuards(hocVienRoutes),
  },
  {
    path: PATH.GIAOVIEN.ROOT,
    element: <LayoutGiaoVien />,
    children: withGuards(giaoVienRoutes),
  },
  // Màn làm bài thi full màn hình, không dùng layout học viên
  {
    path: "/lam-bai/:idBaithi",
    element: (
      <RouteGuard
        isAuth={true}
        redirectPath="/auth/login"
        element={<LamBaiThi />}
      />
    ),
  },

  {
    path: PATH.AUTH.ROOT,
    element: <LayoutAuth />,
    children: [
      { path: PATH.AUTH.LOGIN, element: <Login /> },
      { path: PATH.AUTH.LOGIN_GIAOVIEN, element: <LoginGiaoVien /> },
      { path: PATH.AUTH.REGISTER, element: <Register /> },
    ],
  },
]);
