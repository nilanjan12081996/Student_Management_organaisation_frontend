import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { forgotPasswordIcon } from "../../../assets/images/images";
import { forgotPassword } from "../../../Reducer/AuthSlice";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { loadingForgot } = useSelector((state) => state?.auth || {});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const res = await dispatch(
      forgotPassword({
        email: data.email.trim().toLowerCase(),
        base_url: window.location.origin,
      })
    );

    if (forgotPassword.fulfilled.match(res)) {
      toast.success(
        res.payload?.message || "Password reset instructions sent to your email."
      );
    } else {
      toast.error(
        res.payload?.message || "Unable to send reset link. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-4">
          <img
            className="inline-block w-40 object-contain"
            src={forgotPasswordIcon}
            alt="Forgot Password"
          />
        </div>
        <h1 className="text-3xl font-semibold text-[#0B2C3F] mb-2">
          Forgot your password?
        </h1>
        <p className="text-sm text-[#8E8E8E] mb-7">
          Enter your organisation email and we&apos;ll send you reset
          instructions.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
          <div>
            <input
              type="email"
              id="email"
              className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-3 px-4"
              placeholder="Enter your organisation email"
              {...register("email", { required: "Email is required" })}
            />
            {errors?.email && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.email.message}
              </small>
            )}
          </div>

          <button
            type="submit"
            disabled={loadingForgot}
            className={`text-white bg-[#b90300] hover:bg-[#0B2C3F] font-medium rounded-md text-base w-full px-5 py-3 text-center transition duration-200 ${
              loadingForgot ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loadingForgot ? "Sending..." : "Reset Password"}
          </button>

          <div className="text-center pt-2">
            <Link
              className="text-sm text-[#b90300] font-medium hover:text-[#0B2C3F]"
              to="/login"
            >
              Back to Log In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
