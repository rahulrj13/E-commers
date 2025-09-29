import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  generateUserId,
  saveUserSession,
  getPendingProfile,
  clearPendingProfile,
  generateOtpCode,
  savePendingOtp,
  getPendingOtp,
  clearPendingOtp,
} from "./auth";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
{"index.css"}
const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState("creds"); 
  const [formValues, setFormValues] = useState({
    emailOrPhone: "",
    password: "",
  });
  const [otp, setOtp] = useState("");
  const [shownOtp, setShownOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const emailOrPhone = formData.get('emailOrPhone')?.trim();
    const password = formData.get('password')?.trim();


    if (!emailOrPhone || !password) {
      alert("Please enter email/phone and password");
      return;
    }

    const pending = getPendingProfile();
    if (!pending) {
      alert("Please sign up first.");
      return;
    }

    const matchesUser =
      (pending.email && pending.email === emailOrPhone) ||
      (pending.phone && pending.phone === emailOrPhone);

    if (!matchesUser) {
      alert("Email/Phone not found. Please check your credentials.");
      return;
    }

    if (pending.password !== password) {
      alert("Password does not match. Please enter the correct password.");
      return;
    }

    const code = generateOtpCode();
    savePendingOtp(code);
    setShownOtp(code);
    setFormValues({ emailOrPhone, password });
    setStep("otp");
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const expected = getPendingOtp();
    if (!otp || otp !== expected) {
      alert("Invalid OTP");
      return;
    }

    const pending = getPendingProfile();
    const userId = generateUserId();
    saveUserSession({
      userId,
      profile: {
        name: pending?.name || "User",
        email: pending?.email || formValues.emailOrPhone,
        profilePhoto: pending?.profilePhoto || null,
      },
    });
    clearPendingOtp();
    clearPendingProfile();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-9xl w-full gap-14 flex  p-6  log flex-wrap">
        <div className="flex items-center w-1/2 justify-center">
          <img
            src="/register.jpg"
            alt="Shopping Cart with Phone"
            className=" object-cover w-full xl:hidden pic"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">Log in to Exclusive</h2>
          <p className="text-gray-600 mb-8">Enter your details below</p>

          {step === "creds" && (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="emailOrPhone"
                  placeholder="Email or Phone Number"
                  className="w-full border-b border-gray-300 focus:outline-none focus:border-red-500 py-2"
                  required
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className="w-full pr-12 border-b border-gray-300 focus:outline-none focus:border-red-500 py-2"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition-colors"
                >
                  Log In
                </button>

                <NavLink
                  to="/forgot-password"
                  className="text-red-500 hover:underline text-sm font-medium"
                >
                  Forgot Password?
                </NavLink>
              </div>
              <NavLink to="/SignUp">Creat a new account</NavLink>
            </form>
          )}

          {step === "otp" && (
            <form className="space-y-6" onSubmit={handleVerify}>
              <div>
                <p className="text-gray-700">
                  Enter the OTP sent to your contact.
                </p>
                <p className="text-sm text-gray-500">
                  Demo OTP: <span className="font-semibold">{shownOtp}</span>
                </p>
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  className="w-full border-b border-gray-300 focus:outline-none focus:border-red-500 py-2"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition-colors"
                >
                  Verify & Continue
                </button>
                <button
                  type="button"
                  className="text-red-500 hover:underline text-sm font-medium"
                  onClick={() => {
                    const code = generateOtpCode();
                    savePendingOtp(code);
                    setShownOtp(code);
                  }}
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
