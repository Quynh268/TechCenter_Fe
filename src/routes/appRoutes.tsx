import Home from "../pages/public_page/Home/Home";
import DetailCourse from "../pages/public_page/Detail_Course";
import PayCourse from "../pages/public_page/Pay_Course";
import { Interface } from "../types";
import PayResults from "../pages/public_page/PayResults";

export const appRoutes: Interface.AppRoute[] = [
  { path: "/", element: <Home /> },
  { path: "/courses/:id", element: <DetailCourse /> },
  { path: "/pay", element: <PayCourse /> },
  { path: "/payresult", element: <PayResults /> }
];
