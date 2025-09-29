import React, { useState, useEffect } from "react";
import { FaStar, FaShoppingCart, FaArrowRight, FaFire } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AllproBrandPRoducts from "../../Data/Items";

const FlashSales = ({ setCart }) => {
  const navigate = useNavigate();

  const addToCart = (id, image, name, currentPrice) => {
    const obj = {
      id,
      image,
      name,
      price: currentPrice,
      quantity: 1,
      subtotal: currentPrice,
    };

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * item.price,
              }
            : item
        );
      } else {
        return [...prevCart, obj];
      }
    });

    toast.success(`${name} added successfully!`, {
      position: "top-right",
      autoClose: 500,
      theme: "dark",
    });
  };

  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 1,
    minutes: 5,
    seconds: 10,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        const { days, hours, minutes, seconds } = prevTime;
        if (seconds > 0) return { ...prevTime, seconds: seconds - 1 };
        if (minutes > 0)
          return { ...prevTime, minutes: minutes - 1, seconds: 59 };
        if (hours > 0)
          return { ...prevTime, hours: hours - 1, minutes: 59, seconds: 59 };
        if (days > 0)
          return { days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashSaleItems = Array.isArray(AllproBrandPRoducts)
    ? AllproBrandPRoducts.slice(0, 7)
    : [];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="w-5 h-10 bg-red-600 rounded"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-red-600 flex items-center">
            <FaFire className="mr-2" /> Flash Sales
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          {["days", "hours", "minutes", "seconds"].map((unit, idx) => (
            <React.Fragment key={unit}>
              {idx > 0 && (
                <span className="text-xl font-bold text-gray-900">:</span>
              )}
              <div className="text-center">
                <div className="bg-gray-900 text-white text-lg md:text-xl font-bold py-2 px-3 rounded">
                  {timeLeft[unit].toString().padStart(2, "0")}
                </div>
                <span className="text-xs text-gray-600 capitalize">{unit}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-12">
        {flashSaleItems.slice(0, 5).map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/ProductDetails/${product.id}`)}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="relative bg-gray-200 h-48 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-4 mix-blend-multiply"
              />

              <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold py-1 px-2 rounded">
                -{product.discount}%
              </div>

              <div className="crd2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(
                      product.id,
                      product.image,
                      product.name,
                      product.currentPrice
                    );
                  }}
                  className="absolute bottom-0 left-0 right-0 bg-black text-white py-2 font-medium flex items-center justify-center rounded-b-xl transition-opacity duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 crd"
                >
                  <FaShoppingCart className="mr-2" /> Add To Cart
                </button>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2 line-clamp-1">
                {product.name}
              </h3>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-red-600 font-bold">
                  ${product.currentPrice}
                </span>
                <span className="text-gray-500 line-through text-sm">
                  ${product.originalPrice}
                </span>
              </div>
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  {[...Array(product.rating)].map((_, i) => (
                    <FaStar key={i} className="fill-current" />
                  ))}
                </div>
                <span className="text-gray-500 text-sm ml-2">
                  ({product.reviews})
                </span>
              </div>
            </div>

            <div className="flex border overflow-hidden p-2 bg-black rounded-b-md m-0.5 hidden crd2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(
                    product.id,
                    product.image,
                    product.name,
                    product.currentPrice
                  );
                }}
                className="flex items-center justify-center w-full text-white bg-black"
              >
                <FaShoppingCart className="mr-2 text-xl text-white" /> Add To
                Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate("/products")}
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-md transition-colors duration-300 flex items-center justify-center mx-auto"
        >
          View All Products <FaArrowRight className="ml-2" />
        </button>
      </div>
    </div>
  );
};

export default FlashSales;
