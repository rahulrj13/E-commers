import React, { useState, useEffect } from "react";
import { CgProfile } from "react-icons/cg";
import { PiBagLight } from "react-icons/pi";
import { MdOutlineCancel, MdOutlineRateReview } from "react-icons/md";
import { LuLogOut } from "react-icons/lu";
import { NavLink, useNavigate } from "react-router-dom";
import { isLoggedIn, getUserProfile, logoutUser, getPendingProfile } from "../Registers/auth";

const AccountMenu = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");


  useEffect(() => {
    if (isLoggedIn()) {
      const profile = getUserProfile();
      setUserName(profile?.name || "");
    } else {
      setUserName("");
    }
  }, []);

  const handleLogout = () => {
  
    const pending = getPendingProfile();
    logoutUser();
    setUserName("");
    
    
    if (pending) {
      navigate("/Login"); 
    } else {
      navigate("/SignUp");
    }
  };

  const menuItems = [
    { label: "Manage My Account", icon: <CgProfile size={22} />, to: "/account" },
    { label: "My Order", icon: <PiBagLight size={22} />, to: "/orders" },
    { label: "My Cancellations", icon: <MdOutlineCancel size={22} />, to: "/cancellations" },
    { label: "My Reviews", icon: <MdOutlineRateReview size={22} />, to: "/reviews" },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-700 opacity-90 to-gray-900 text-white rounded-xl shadow-lg p-2 w-64">
      {userName && (
        <div className="px-4 py-2 rounded-t-lg text-sm font-semibold bg-red-500 text-white">
          Hello, {userName} 
        </div>
      )}

      <ul className="space-y-3">
        {menuItems.map((item, i) => (
          <li key={i}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300 
                hover:bg-gray-800 ${isActive ? "bg-gray-800" : ""}`
              }
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          </li>
        ))}

       
        <li>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full text-left px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300"
          >
            <LuLogOut size={22} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default AccountMenu;
