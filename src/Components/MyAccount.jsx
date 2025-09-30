import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import {
  isLoggedIn,
  getUserProfile,
  saveUserSession,
  getUserId,
  updateUserProfile,
} from "../Registers/auth";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import ProfilePhotoUpload from "./ProfilePhotoUpload";

const MyAccount = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [profilePhoto, setProfilePhoto] = useState(null);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (isLoggedIn()) {
      const profile = getUserProfile();
      if (profile) {
        setFormData((prev) => ({
          ...prev,
          firstName: profile.name?.split(" ")[0] || "",
          lastName: profile.name?.split(" ").slice(1).join(" ") || "",
          email: profile.email || "",
          phone: profile.phone || "",
          address: profile.address || "",
        }));
        setProfilePhoto(profile.profilePhoto || null);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email) {
      setMessage({ type: "error", text: "First name and email are required" });
      return;
    }

    const userId = getUserId();
    const updatedProfile = {
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
    };

    saveUserSession({ userId, profile: updatedProfile });
    setMessage({ type: "success", text: "Profile updated successfully!" });

    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    toast.success(" Profile Update successfully!", {
      position: "top-right",
      autoClose: 500,
      theme: "dark",
    });
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (
      !formData.currentPassword ||
      !formData.newPassword ||
      !formData.confirmPassword
    ) {
      setMessage({ type: "error", text: "All password fields are required" });
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }

    if (formData.newPassword.length < 6) {
      setMessage({
        type: "error",
        text: "New password must be at least 6 characters",
      });
      return;
    }

    const pending = localStorage.getItem("app_pending_profile");
    if (pending) {
      const pendingData = JSON.parse(pending);
      pendingData.password = formData.newPassword;
      localStorage.setItem("app_pending_profile", JSON.stringify(pendingData));
    }

    setMessage({ type: "success", text: "Password updated successfully!" });

    setFormData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));

    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 py-12">
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm text-gray-500">
          <NavLink to="/">Home</NavLink>/
          <span className="text-black font-medium">My Account</span>
        </div>
        <p className="text-sm">
          Welcome!{" "}
          <span className="text-red-500 font-medium">
            {formData.firstName} {formData.lastName}
          </span>
        </p>
      </div>

      {/* Messages */}
      {message.text && (
        <div
          className={`mb-4 p-3 rounded-md ${
            message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-red-100 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-gray-800">Manage My Account</h3>
            <ul className="space-y-2 mt-2">
              <li
                className={`cursor-pointer ${
                  activeTab === "profile"
                    ? "text-red-500 font-medium"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => setActiveTab("profile")}
              >
                My Profile
              </li>
              <li
                className={`cursor-pointer ${
                  activeTab === "password"
                    ? "text-red-500 font-medium"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => setActiveTab("password")}
              >
                Change Password
              </li>
              <li className="text-gray-500 cursor-pointer hover:text-gray-800">
                Address Book
              </li>
              <li className="text-gray-500 cursor-pointer hover:text-gray-800">
                My Payment Options
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-800">My Orders</h3>
            <ul className="space-y-2 mt-2">
              <li className="text-gray-500 cursor-pointer hover:text-gray-800">
                My Returns
              </li>
              <li className="text-gray-500 cursor-pointer hover:text-gray-800">
                My Cancellations
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-800">My Wishlist</h3>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 md:col-span-3">
          <h2 className="text-red-500 text-lg font-semibold mb-6">
            Edit Your Profile
          </h2>

          {activeTab === "profile" ? (
            <form className="space-y-6" onSubmit={handleProfileUpdate}>
              <div className="flex justify-center mb-6">
                <ProfilePhotoUpload
                  currentPhoto={profilePhoto}
                  onPhotoUpdate={setProfilePhoto}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </form>
          ) : (
            <form className="space-y-6" onSubmit={handlePasswordChange}>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Current Password"
                  className="w-full mb-3 p-3 pr-12 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showCurrentPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="New Password"
                  className="w-full mb-3 p-3 pr-12 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showNewPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm New Password"
                  className="w-full p-3 pr-12 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>
            </form>
          )}

          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Cancel
            </button>
            {activeTab === "profile" ? (
              <button
                type="submit"
                onClick={handleProfileUpdate}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md transition-all duration-300"
              >
                Save Changes
              </button>
            ) : (
              <button
                type="submit"
                onClick={handlePasswordChange}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md transition-all duration-300"
              >
                Change Password
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
