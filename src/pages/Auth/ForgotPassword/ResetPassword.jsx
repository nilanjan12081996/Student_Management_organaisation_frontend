import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { forgotPasswordIcon } from "../../../assets/images/images";
import { resetPassword } from "../../../Reducer/AuthSlice";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordVal = watch("password");

  const onSubmit = async (data) => {
    setSubmitting(true);
    const res = await dispatch(
      resetPassword({
        token,
        password: data.password,
      })
    );
    setSubmitting(false);

    if (resetPassword.fulfilled.match(res)) {
      toast.success(res.payload?.message || "Password reset successfully!");
      navigate("/login");
    } else {
      toast.error(res.payload?.message || "Failed to reset password.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-4">
          <img
            className="inline-block w-40 object-contain"
            src={forgotPasswordIcon}
            alt="Reset Password"
          />
        </div>
        <h1 className="text-3xl font-semibold text-[#0B2C3F] mb-2">
          Set New Password
        </h1>
        <p className="text-sm text-[#8E8E8E] mb-7">
          Create a new password for your organisation account.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
          <div>
            <input
              type="password"
              placeholder="New Password"
              className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-3 px-4"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors?.password && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.password.message}
              </small>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Confirm New Password"
              className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-3 px-4"
              {...register("confirmPassword", {
                required: "Please confirm password",
                validate: (val) =>
                  val === passwordVal || "Passwords do not match",
              })}
            />
            {errors?.confirmPassword && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.confirmPassword.message}
              </small>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`text-white bg-[#b90300] hover:bg-[#0B2C3F] font-medium rounded-md text-base w-full px-5 py-3 text-center transition duration-200 ${
              submitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {submitting ? "Updating..." : "Update Password"}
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

export default ResetPassword;
