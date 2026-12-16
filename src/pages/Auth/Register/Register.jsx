import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { LoginImg, loginLogo } from "../../../assets/images/images";
import { registerOrganisation } from "../../../Reducer/AuthSlice";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loadingRegister } = useSelector((state) => state?.auth || {});

  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  const onSubmit = async (data) => {
    setErrorMessage("");

    const payload = {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      domain: data.domain?.trim() || "",
      password: data.password,
    };

    const actionResult = await dispatch(registerOrganisation(payload));

    if (registerOrganisation.fulfilled.match(actionResult)) {
      toast.success(
        actionResult.payload?.message ||
          "Organisation registered successfully! Please log in."
      );
      navigate("/login", { state: { registeredEmail: payload.email } });
    } else {
      const err = actionResult.payload;
      const msg =
        typeof err === "string"
          ? err
          : err?.message || "Registration failed. Please try again.";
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
            <span className="text-center py-2 text-sm font-semibold rounded-lg bg-white text-[#b90300] shadow-sm">
              Register
            </span>
            <Link
              to="/login"
              className="text-center py-2 text-sm font-medium rounded-lg text-[#0B2C3F] hover:text-[#b90300] transition"
            >
              Log In
            </Link>
          </div>

          <div className="mb-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b90300] mb-1">
              <HiOutlineOfficeBuilding className="text-base" />
              <span>Organisation Portal</span>
            </div>
            <h1 className="font-semibold text-[28px] sm:text-[32px] leading-tight text-[#0B2C3F]">
              Register your{" "}
              <span className="text-[#b90300]">ORGANISATION</span>
            </h1>
            <p className="text-sm text-[#8E8E8E] mt-1">
              Create your organisation account to get started.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-[#b90300]">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="text-sm text-[#263A43] font-medium pb-1.5 block"
              >
                Organisation Name <span className="text-[#b90300]">*</span>
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter organisation name"
                className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 px-3.5"
                {...register("name", {
                  required: "Organisation name is required",
                })}
              />
              {errors.name && (
                <small className="text-red-500 text-xs mt-1 block">
                  {errors.name.message}
                </small>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="text-sm text-[#263A43] font-medium pb-1.5 block"
                >
                  Email Address <span className="text-[#b90300]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="org@example.com"
                  className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 px-3.5"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                />
                {errors.email && (
                  <small className="text-red-500 text-xs mt-1 block">
                    {errors.email.message}
                  </small>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm text-[#263A43] font-medium pb-1.5 block"
                >
                  Phone Number <span className="text-[#b90300]">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Enter phone number"
                  className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 px-3.5"
                  {...register("phone", {
                    required: "Phone number is required",
                    minLength: {
                      value: 7,
                      message: "Enter a valid phone number",
                    },
                  })}
                />
                {errors.phone && (
                  <small className="text-red-500 text-xs mt-1 block">
                    {errors.phone.message}
                  </small>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="domain"
                className="text-sm text-[#263A43] font-medium pb-1.5 block"
              >
                Organisation Domain{" "}
                <span className="text-xs text-[#8E8E8E] font-normal">
                  (Optional)
                </span>
              </label>
              <input
                type="text"
                id="domain"
                placeholder="e.g. myinstitute.edu"
                className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 px-3.5"
                {...register("domain")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="password"
                  className="text-sm text-[#263A43] font-medium pb-1.5 block"
                >
                  Password <span className="text-[#b90300]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder="Create password"
                    className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 pl-3.5 pr-10"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Minimum 6 characters",
                      },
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

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="text-sm text-[#263A43] font-medium pb-1.5 block"
                >
                  Confirm Password <span className="text-[#b90300]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    placeholder="Confirm password"
                    className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 pl-3.5 pr-10"
                    {...register("confirmPassword", {
                      required: "Please confirm password",
                      validate: (val) =>
                        val === passwordValue || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <AiOutlineEyeInvisible className="text-lg" />
                    ) : (
                      <AiOutlineEye className="text-lg" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <small className="text-red-500 text-xs mt-1 block">
                    {errors.confirmPassword.message}
                  </small>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loadingRegister}
              className={`text-white bg-[#b90300] font-medium hover:bg-[#0B2C3F] focus:ring-4 focus:outline-none focus:ring-red-200 rounded-md text-base w-full px-5 py-3 text-center transition duration-200 mt-2 ${
                loadingRegister ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loadingRegister ? "Registering..." : "Register Organisation"}
            </button>
          </form>

          <p className="text-center text-sm text-[#615D5D] mt-6">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-[#b90300] font-semibold hover:text-[#0B2C3F]"
            >
              Log In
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

export default Register;
