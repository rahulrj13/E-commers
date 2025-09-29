import { FaFemale, FaMale, FaHome, FaBaby, FaDog } from "react-icons/fa";
import { MdSportsSoccer } from "react-icons/md";
import { GiClothes, GiHeartInside } from "react-icons/gi";
import { PiLaptopBold } from "react-icons/pi";
import products from "../../Data/Items";

const HomeComp1 = ({ setFilterItems }) => {
  const find = (category) => {
    const itemsFind = products.filter((item) => item.category === category);
    console.log("mil Gya ");

    setFilterItems(itemsFind);
  };

  const categories = [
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

  return (
    <div className="flex overflow-x-scroll w-full  gap-10  p-6 bg-white line">
      {categories.map((cat, index) => (
        <div
          key={index}
          onClick={() => find(cat.name)}
          className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
        >
          {cat.icon}
          <span className="text-gray-800 font-medium text-nowrap ">
            {cat.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HomeComp1;
