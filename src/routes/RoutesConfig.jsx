import { Navigate } from "react-router-dom";
import OutsideLayout from "../ui/layout/OutsideLayout";
import InsideLayout from "../ui/layout/InsideLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Register from "../pages/Auth/Register/Register";
import Login from "../pages/Auth/Login/Login";
import ForgotPassword from "../pages/Auth/ForgotPassword/ForgotPassword";
import ResetPassword from "../pages/Auth/ForgotPassword/ResetPassword";

const allRoutes = [
  {
    path: "/",
    element: <OutsideLayout />,
    children: [
      { index: true, element: <Register /> },
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "reset-password/:token", element: <ResetPassword /> },
    ],
  },
  {
    path: "/dashboard",
    element: <InsideLayout />,
    children: [{ index: true, element: <Dashboard /> }],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

export default allRoutes;
