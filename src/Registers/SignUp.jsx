import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { NavLink, useNavigate } from "react-router-dom";
import { savePendingProfile } from "./auth";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import ProfilePhotoUpload from "../Components/ProfilePhotoUpload";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const password = formData.get('password')?.trim();


    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    savePendingProfile({ name, email, password, profilePhoto });
    navigate("/Login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Create an account
            </h2>
            <p className="mt-2 text-gray-600">Enter your details below</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Profile Photo Upload */}
            <div className="flex justify-center">
              <ProfilePhotoUpload 
                currentPhoto={profilePhoto} 
                onPhotoUpdate={setProfilePhoto} 
              />
            </div>

            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                required
              />
            </div>

            <div>
              <input
                type="text"
                name="email"
                placeholder="Email or Phone Number"
                className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                required
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full px-4 py-3 pr-12 border-b border-gray-300 focus:outline-none focus:border-red-500 transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-4 px-4 rounded-md hover:bg-red-700 transition-colors font-medium"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6">
            <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
              <FcGoogle className="text-xl" />
              <span className="text-gray-700 font-medium">
                Sign up with Google
              </span>
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have account?{" "}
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

export default SignUp;
