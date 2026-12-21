import { Navigate } from "react-router-dom";
import OutsideLayout from "../ui/layout/OutsideLayout";
import InsideLayout from "../ui/layout/InsideLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Teachers from "../pages/Teachers/Teachers";
import Register from "../pages/Auth/Register/Register";
import VerifyOtp from "../pages/Auth/VerifyOtp/VerifyOtp";
import Login from "../pages/Auth/Login/Login";
import ForgotPassword from "../pages/Auth/ForgotPassword/ForgotPassword";
import ResetPassword from "../pages/Auth/ForgotPassword/ResetPassword";

const allRoutes = [
  {
    path: "/",
    element: <OutsideLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "verify-otp", element: <VerifyOtp /> },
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
    path: "/teachers",
    element: <InsideLayout />,
    children: [{ index: true, element: <Teachers /> }],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

export default allRoutes;
