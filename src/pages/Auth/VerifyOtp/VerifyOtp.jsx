import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { LoginImg, loginLogo } from "../../../assets/images/images";
import { verifyCompanyOtp } from "../../../Reducer/CompanySlice";

const OTP_LENGTH = 6;

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { loadingVerifyOtp, pendingVerifyEmail } = useSelector(
    (state) => state?.company || {}
  );

  const initialEmail =
    location.state?.email ||
    pendingVerifyEmail ||
    sessionStorage.getItem("pending_verify_email") ||
    "";

  const [email, setEmail] = useState(initialEmail);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [errorMessage, setErrorMessage] = useState("");
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleDigitChange = (index, value) => {
    const cleaned = value.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...otpDigits];
      next[index] = "";
      setOtpDigits(next);
      return;
    }

    // Handle paste/multi-char input in a box
    if (cleaned.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < OTP_LENGTH - index && i < cleaned.length; i += 1) {
        next[index + i] = cleaned[i];
      }
      setOtpDigits(next);
      const focusIdx = Math.min(index + cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = cleaned;
    setOtpDigits(next);

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setOtpDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmedEmail = email.trim().toLowerCase();
    const otp = otpDigits.join("");

    if (!trimmedEmail) {
      setErrorMessage("Organisation email is required.");
      return;
    }
    if (otp.length < OTP_LENGTH) {
      setErrorMessage(`Please enter the ${OTP_LENGTH}-digit OTP.`);
      return;
    }

    const actionResult = await dispatch(
      verifyCompanyOtp({
        email: trimmedEmail,
        otp,
      })
    );

    if (verifyCompanyOtp.fulfilled.match(actionResult)) {
      toast.success(
        actionResult.payload?.message ||
          "OTP verified successfully! Please log in."
      );
      navigate("/login", { state: { registeredEmail: trimmedEmail } });
    } else {
      const payload = actionResult.payload;
      const msg =
        typeof payload === "string"
          ? payload
          : payload?.message || "Invalid or expired OTP. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white flex">
      {/* Left Form Section */}
      <div className="w-full lg:w-6/12 flex justify-center items-center px-6 py-8 sm:px-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img
              src={loginLogo}
              alt="Organisation Panel Logo"
              className="inline-block w-36 object-contain"
            />
          </div>

          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b90300] mb-1">
              <HiOutlineShieldCheck className="text-base" />
              <span>Email Verification</span>
            </div>
            <h1 className="font-semibold text-[28px] sm:text-[32px] leading-tight text-[#0B2C3F]">
              Verify your <span className="text-[#b90300]">OTP</span>
            </h1>
            <p className="text-sm text-[#8E8E8E] mt-1">
              Enter the 6-digit verification code sent to your organisation
              email.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-[#b90300]">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="verify-email"
                className="text-sm text-[#263A43] font-medium pb-1.5 block"
              >
                Organisation Email
              </label>
              <input
                id="verify-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="org@example.com"
                className="bg-white border border-[#dfdfdf] text-[#323232] text-sm rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none block w-full py-2.5 px-3.5"
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#263A43] font-medium pb-2 block">
                Enter 6-Digit OTP
              </label>
              <div
                className="grid grid-cols-6 gap-2 sm:gap-3"
                onPaste={handlePaste}
              >
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    aria-label={`OTP digit ${index + 1}`}
                    className="h-12 w-full text-center text-lg font-semibold text-[#0B2C3F] bg-white border border-[#dfdfdf] rounded-lg focus:ring-1 focus:ring-[#b90300] focus:border-[#b90300] focus:outline-none"
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loadingVerifyOtp}
              className={`text-white bg-[#b90300] font-medium hover:bg-[#0B2C3F] focus:ring-4 focus:outline-none focus:ring-red-200 rounded-md text-base w-full px-5 py-3 text-center transition duration-200 ${
                loadingVerifyOtp ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loadingVerifyOtp ? "Verifying..." : "Verify OTP"}
            </button>
          </form>

          <div className="flex items-center justify-between text-sm text-[#615D5D] mt-6">
            <Link to="/register" className="hover:text-[#0B2C3F]">
              Back to Register
            </Link>
            <Link
              to="/login"
              className="text-[#b90300] font-semibold hover:text-[#0B2C3F]"
            >
              Go to Log In
            </Link>
          </div>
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

export default VerifyOtp;
