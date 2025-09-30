import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { GrCart } from "react-icons/gr";
import SideMenu from "../Mobile/Menu/SideMenu";
import { CgProfile } from "react-icons/cg";
import AccountMenu from "./AccountMenu";
import productsData from "../Data/Items";
import {
  isLoggedIn,
  getUserProfile,
  getPendingProfile,
} from "../Registers/auth";
{
  ("index.css");
}

const Navbaar = ({ cart, like }) => {
  const [open, setOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userProfilePhoto, setUserProfilePhoto] = useState(null);
  const menuRef = useRef();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTurm, setSearchTurm] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [phoneQuery, sePhoneQuery] = useState("");

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const updateUserInfo = () => {
      if (isLoggedIn()) {
        const profile = getUserProfile();
        if (profile && profile.name) {
          setUserName(profile.name);
          setUserProfilePhoto(profile.profilePhoto || null);
        } else {
          setUserName("");
          setUserProfilePhoto(null);
        }
      } else {
        setUserName("");
        setUserProfilePhoto(null);
      }
    };

    updateUserInfo();

    window.addEventListener("storage", updateUserInfo);
    window.addEventListener("userLogout", updateUserInfo);
    window.addEventListener("userLogin", updateUserInfo);

    return () => {
      window.removeEventListener("storage", updateUserInfo);
      window.removeEventListener("userLogout", updateUserInfo);
      window.removeEventListener("userLogin", updateUserInfo);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => (document.body.style.overflow = "unset");
  }, [open]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handlSubmilt = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchTurm);
    setSearchOpen(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTurm(value);

    if (value.trim() === "") {
      setFiltered([]);
    } else {
      const results = products.filter(
        (item) =>
          (item?.name || item?.title) &&
          (item.name?.toLowerCase() || item.title?.toLowerCase()).includes(
            value.toLowerCase()
          )
      );
      setFiltered(results);
    }
  };

  const handleSelect = (item) => {
    setSearchTurm("");
    setFiltered([]);
    const cleanLink = item.link?.replace("/product", "") || "";
    navigate(`/productdetails/${item.id}` + cleanLink);
  };

  return (
    <>
      <div className="navbar-container">
        <nav className="desktop-nav">
          <NavLink to="/" className="logo">
            <h1>Exclusive</h1>
          </NavLink>

          <div className="nav-links items-center w-[80%">
            {["Home", "Contact", "About"].map((item, index) => (
              <NavLink
                key={index}
                to={`/${
                  item === "Home" ? "" : item.toLowerCase().replace(" ", "")
                }`}
                className="nav-link"
              >
                <span>{item}</span>
                <span className="link-underline"></span>
              </NavLink>
            ))}
            {!userName && (
              <NavLink
                to={getPendingProfile() ? "/Login" : "/SignUp"}
                className="nav-link"
              >
                <span>{getPendingProfile() ? "Login" : "Sign Up"}</span>
                <span className="link-underline"></span>
              </NavLink>
            )}
            {userName && (
              <span className="nav-link cursor-default">
                <span>{userName}</span>
                <span className="link-underline"></span>
              </span>
            )}
            <form
              className="relative w-[400px] border flex  items-center  justify-between"
              onSubmit={handlSubmilt}
            >
              <input
                type="text"
                value={searchTurm}
                onChange={handleSearchChange}
                placeholder="What are you looking for?"
                className="outline-0  w-[370px] px-3"
              />
              <IoSearch
                onChange={handleSearchChange}
                className=" bg-gray-300  text-white text-4xl "
              />
            </form>
          </div>

          <div className=" flex items-center justify-between">
            {filtered.length > 0 && (
              <div className="absolute bg-white  w-full h-[300px] overflow-y-scroll top-20 left-0 rounded shadow-lg z-50">
                {filtered.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="p-2 cursor-pointer hover:bg-gray-100 flex items-center"
                  >
                    <div>
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name || item.title}
                          className="w-28 h-28 object-cover inline-block mr-2"
                        />
                      )}
                    </div>
                    {item.name || item.title}
                  </li>
                ))}
              </div>
            )}
            <div className="action-icons">
              <NavLink to="/wishlist" className="icon-link">
                <CiHeart className="icon" />
                {Array.isArray(like) && like.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md">
                    {like.length}
                  </span>
                )}
              </NavLink>

              <NavLink to="/cart" className="icon-link relative">
                <GrCart className="icon text-2xl" />
                {Array.isArray(cart) && cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md">
                    {cart.length}
                  </span>
                )}
              </NavLink>

              <div className="relative group">
                <NavLink to="/account" className="icon-link">
                  {userProfilePhoto ? (
                    <img
                      src={userProfilePhoto}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover border-2 border-gray-300"
                    />
                  ) : (
                    <CgProfile className="icon" />
                  )}
                </NavLink>
                <div className="absolute group-hover:block mt-0.5 -left-52 z-auto hidden">
                  <AccountMenu />
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className=" flex  p-4 justify-between items-center  w-full hidden mobe">
          <div
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            ref={menuRef}
          >
            <span className={`menu-line ${open ? "open" : ""}`}></span>
            <span className={`menu-line ${open ? "open" : ""}`}></span>
            <span className={`menu-line ${open ? "open" : ""}`}></span>

            {open && (
              <div className="mobile-menu">
                <SideMenu />
              </div>
            )}
          </div>

          <NavLink to="/" className="mobile-logo">
            <h1>Exclusive</h1>
          </NavLink>
          <div className="relative">
            <IoSearch
              className="text-3xl cursor-pointer"
              onClick={() => setSearchOpen(!searchOpen)}
            />
          </div>

          <div className="mobile-actions p-2">
            <NavLink to="/cart" className="icon-link">
              <GrCart className="icon" />
              {Array.isArray(cart) && cart.length > 0 && (
                <span className="absolute  right-14 top-1 bg-green-600 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow-md">
                  {cart.length}
                </span>
              )}
            </NavLink>

            <NavLink to="/account" className="icon-link">
              {userProfilePhoto ? (
                <img
                  src={userProfilePhoto}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover border-2 border-gray-300"
                />
              ) : (
                <CgProfile className="icon" />
              )}
            </NavLink>
          </div>
        </div>
        {searchOpen && (
          <div
            onSubmit={handlSubmilt}
            className={`absolute bg-white w-full p-2  border-gray-200
            transform transition-all duration-300 ease-in-out
            ${
              searchOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-5 opacity-0 pointer-events-none"
            }
          `}
          >
            <div>
              <input
                placeholder="What are you looking for?"
                type="text"
                onChange={handleSearchChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    console.log("Searching for:", e.target.value);
                    setSearchOpen(false);
                  }
                }}
                className="outline-0 border border-gray-200  py-2 px-3 w-full"
              />
            </div>

            {filtered.length > 0 && (
              <div className="absolute bg-white  w-full h-[200px] overflow-y-scroll top-20 left-0 rounded shadow-lg z-50">
                {filtered.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="p-2 cursor-pointer hover:bg-gray-100 flex items-center"
                  >
                    <div className="p-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name || item.title}
                          className="w-28 h-28 object-cover inline-block mr-2"
                        />
                      )}
                    </div>
                    {item.name || item.title}
                  </li>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Navbaar;
