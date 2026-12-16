import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { LoginImg, loginLogo } from "../../../assets/images/images";
import { loginOrganisation } from "../../../Reducer/AuthSlice";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { loadingLogin } = useSelector((state) => state?.auth || {});

  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const prefilledEmail = location.state?.registeredEmail;
    const savedEmail = localStorage.getItem("remembered_org_email");

    if (prefilledEmail) {
      setValue("email", prefilledEmail);
    } else if (savedEmail) {
      setValue("email", savedEmail);
      setValue("rememberMe", true);
    }
  }, [location.state, setValue]);

  const onSubmit = async (data) => {
    setErrorMessage("");
    const email = data.email?.trim().toLowerCase();

    const actionResult = await dispatch(
      loginOrganisation({
        email,
        password: data.password,
      })
    );

    if (loginOrganisation.fulfilled.match(actionResult)) {
      if (data.rememberMe) {
        localStorage.setItem("remembered_org_email", email);
      } else {
        localStorage.removeItem("remembered_org_email");
      }

      toast.success(actionResult.payload?.message || "Login successful!");
      navigate("/dashboard");
    } else {
      const payload = actionResult.payload;
      const msg =
        typeof payload === "string"
          ? payload
          : payload?.message || "Invalid credentials. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white flex">
      {/* Left Form Section */}
      <div className="w-full lg:w-6/12 flex justify-center items-center px-6 py-8 sm:px-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <img
              src={loginLogo}
              alt="Organisation Panel Logo"
              className="inline-block w-36 object-contain"
            />
          </div>

          {/* Auth Switcher */}
          <div className="grid grid-cols-2 rounded-xl bg-[#f3f2f7] p-1 mb-6">
            <Link
              to="/register"
              className="text-center py-2 text-sm font-medium rounded-lg text-[#0B2C3F] hover:text-[#b90300] transition"
            >
              Register
            </Link>
            <span className="text-center py-2 text-sm font-semibold rounded-lg bg-white text-[#b90300] shadow-sm">
              Log In
            </span>
          </div>

          <div className="mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b90300] mb-1">
              <HiOutlineOfficeBuilding className="text-base" />
              <span>Organisation Portal</span>
            </div>
            <h1 className="font-semibold text-[28px] sm:text-[34px] leading-tight text-[#0B2C3F]">
              Login to <span className="text-[#b90300]">ORGANISATION</span>
            </h1>
            <p className="text-sm text-[#8E8E8E] mt-1">
              Sign in with your registered organisation credentials.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-[#b90300]">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="text-sm text-[#263A43] font-medium pb-1.5 block"
              >
                Organisation Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your organisation email"
                className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-3 px-3.5"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <small className="text-red-500 text-xs mt-1 block">
                  {errors.email.message}
                </small>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm text-[#263A43] font-medium pb-1.5 block"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-3 pl-3.5 pr-10"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible className="text-lg" />
                  ) : (
                    <AiOutlineEye className="text-lg" />
                  )}
                </button>
              </div>
              {errors.password && (
                <small className="text-red-500 text-xs mt-1 block">
                  {errors.password.message}
                </small>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor="remember"
                className="inline-flex items-center gap-2 text-sm text-[#8E8E8E] cursor-pointer"
              >
                <input
                  id="remember"
                  type="checkbox"
                  className="rounded border-gray-300 text-[#b90300] focus:ring-[#b90300]"
                  {...register("rememberMe")}
                />
                <span>Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-[#8E8E8E] hover:text-[#0B2C3F]"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loadingLogin}
              className={`text-white bg-[#b90300] font-medium hover:bg-[#0B2C3F] focus:ring-4 focus:outline-none focus:ring-red-200 rounded-md text-lg w-full px-5 py-3 text-center transition duration-200 ${
                loadingLogin ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loadingLogin ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="text-center text-sm text-[#615D5D] mt-6">
            New organisation?{" "}
            <Link
              to="/register"
              className="text-[#b90300] font-semibold hover:text-[#0B2C3F]"
            >
              Register Here
            </Link>
          </p>
        </div>
      </div>

      {/* Right Visual Section */}
      <div
        className="hidden lg:block lg:w-6/12 bg-cover bg-no-repeat bg-left"
        style={{ backgroundImage: `url("${LoginImg}")` }}
      />
    </div>
  );
};

export default Login;
