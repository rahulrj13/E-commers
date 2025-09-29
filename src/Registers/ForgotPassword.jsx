import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  getPendingProfile,
  generateOtpCode,
  savePendingOtp,
  getPendingOtp,
  clearPendingOtp,
  generateUserId,
  saveUserSession,
  clearPendingProfile,
} from "./auth";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState("email"); 
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [shownOtp, setShownOtp] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const email = emailOrPhone.trim();

    if (!email) {
      alert("Please enter your email or phone number");
      return;
    }

    const pending = getPendingProfile();
    if (!pending) {
      alert("No account found with this email/phone. Please sign up first.");
      return;
    }

    const matchesUser =
      (pending.email && pending.email === email) ||
      (pending.phone && pending.phone === email);

    if (!matchesUser) {
      alert("No account found with this email/phone number.");
      return;
    }

    const code = generateOtpCode();
    savePendingOtp(code);
    setShownOtp(code); // demo display
    setStep("otp");
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    const expected = getPendingOtp();
    if (!otp || otp !== expected) {
      alert("Invalid OTP");
      return;
    }
    setStep("newPassword");
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    
    if (!newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    // Update the pending profile with new password
    const pending = getPendingProfile();
    if (pending) {
      const updatedProfile = { ...pending, password: newPassword };
      localStorage.setItem("app_pending_profile", JSON.stringify(updatedProfile));
    }

    // Log the user in with new password
    const userId = generateUserId();
    saveUserSession({ 
      userId, 
      profile: { 
        name: pending?.name || "User", 
        email: pending?.email || emailOrPhone 
      } 
    });
    
    clearPendingOtp();
    clearPendingProfile();
    alert("Password reset successfully! You are now logged in.");
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {step === "email" && "Reset Password"}
              {step === "otp" && "Verify OTP"}
              {step === "newPassword" && "Set New Password"}
            </h2>
            <p className="mt-2 text-gray-600">
              {step === "email" && "Enter your email or phone number"}
              {step === "otp" && "Enter the OTP sent to your contact"}
              {step === "newPassword" && "Enter your new password"}
            </p>
          </div>

          {step === "email" && (
            <form className="space-y-6" onSubmit={handleEmailSubmit}>
              <div>
                <input
                  type="text"
                  placeholder="Email or Phone Number"
                  className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-4 px-4 rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Send OTP
              </button>
            </form>
          )}

          {step === "otp" && (
            <form className="space-y-6" onSubmit={handleOtpVerify}>
              <div>
                <p className="text-gray-700 mb-4">Enter the OTP sent to your contact.</p>
                <p className="text-sm text-gray-500 mb-4">
                  Demo OTP: <span className="font-semibold">{shownOtp}</span>
                </p>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition-colors"
                >
                  Verify OTP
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

          {step === "newPassword" && (
            <form className="space-y-6" onSubmit={handlePasswordReset}>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full px-4 py-3 pr-12 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showNewPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm New Password"
                  className="w-full px-4 py-3 pr-12 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-4 px-4 rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Reset Password
              </button>
            </form>
          )}

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Remember your password?{" "}
              <NavLink
                to="/Login"
                className="text-gray-900 font-medium hover:text-red-600 transition-colors"
              >
                Log in
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
