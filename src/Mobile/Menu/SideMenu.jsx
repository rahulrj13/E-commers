import React from "react";
import { NavLink } from "react-router-dom";
import { IoMdHome } from "react-icons/io";
import { IoIosMegaphone, IoIosContact } from "react-icons/io";
import { MdOutlineLogin } from "react-icons/md";
import { CiLogout, CiHeart } from "react-icons/ci";

const SideMenu = ({ setOpen, like }) => {
  const handleClick = () => {
    if (setOpen) setOpen(false); 
  };

  const menuLinks = [
    { to: "/", icon: <IoMdHome className="text-5xl text-blue-600" />, label: "Home" },
    { to: "/about", icon: <IoIosMegaphone className="text-5xl text-green-600" />, label: "About" },
    { to: "/contact", icon: <IoIosContact className="text-5xl text-purple-600" />, label: "Contact" },
    { to: "/SignUp", icon: <MdOutlineLogin className="text-5xl text-red-600" />, label: "Sign Up" },
    { to: "/wishlist", icon: <CiHeart className="text-5xl text-red-500" />, label: "Wishlist" },
    { to: "/logout", icon: <CiLogout className="text-5xl text-red-600" />, label: "LogOut" },
  ];

  return (
    <div className="p-3 flex flex-col gap-4">
      {menuLinks.map((item, idx) => (
        <NavLink
          key={idx}
          to={item.to}
          className={({ isActive }) =>
            `flex items-center gap-4 bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg hover:scale-105 transition-all duration-300 ${
              isActive ? "bg-gray-200" : ""
            }`
          }
          onClick={handleClick}
        >
          {item.icon}
          <span className="text-lg font-semibold">{item.label}</span>

         
          {item.to === "/wishlist" && Array.isArray(like) && like.length > 0 && (
            <span className="ml-auto bg-green-600 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md">
              {like.length}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default SideMenu;
