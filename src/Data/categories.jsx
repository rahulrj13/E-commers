import React from "react";
import { FaMale, FaHome, FaBaby, FaDog } from "react-icons/fa";
import { MdSportsSoccer } from "react-icons/md";
import { GiClothes, GiHeartInside } from "react-icons/gi";
import { PiLaptopBold } from "react-icons/pi";

const categories = [
  { name: "All", icon: null },
  {
    name: "Woman’s Fashion",
    icon: <GiClothes className="text-pink-500 text-2xl" />,
  },
  {
    name: "Men’s Fashion",
    icon: <FaMale className="text-blue-500 text-2xl" />,
  },
  {
    name: "Electronics",
    icon: <PiLaptopBold className="text-indigo-500 text-2xl" />,
  },
  {
    name: "Home & Lifestyle",
    icon: <FaHome className="text-green-500 text-2xl" />,
  },
  {
    name: "Sports & Outdoor",
    icon: <MdSportsSoccer className="text-orange-500 text-2xl" />,
  },
  {
    name: "Baby’s & Toys",
    icon: <FaBaby className="text-purple-500 text-2xl" />,
  },
  {
    name: "Groceries & Pets",
    icon: <FaDog className="text-yellow-600 text-2xl" />,
  },
  {
    name: "Health, Beauty & Medicine",
    icon: <GiHeartInside className="text-pink-500 text-2xl" />,
  },
];

export default categories;
