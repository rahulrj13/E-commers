import React, { useState } from "react";
import { FaStar, FaArrowRight } from "react-icons/fa";
import { AiOutlineHeart, AiOutlineEye } from "react-icons/ai";
import { toast } from "react-toastify";
import AllproBrandPRoducts from "../../Data/Items";
import { useNavigate } from "react-router-dom";
const BestSellingProducts = ({ cart, setCart, like, setLike }) => {
  const navigate = useNavigate();
  const [likedItems, setLikedItems] = useState([]);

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

    toast.success(`${name} added to cart!`, {
      position: "top-right",
      autoClose: 1100,
      theme: "dark",
    });
  };

  const itemLiked = (id, image, name, currentPrice) => {
    const obj = { id, image, name, price: currentPrice };

    setLike((prevLike) => {
      const existing = prevLike.find((item) => item.id === id);
      return existing
        ? prevLike.filter((item) => item.id !== id)
        : [...prevLike, obj];
    });

    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

    toast.success(
      likedItems.includes(id)
        ? `${name} removed from wishlist`
        : `${name} added to wishlist ❤️`,
      {
        position: "top-right",
        autoClose: 1100,
        theme: "dark",
      }
    );
  };

  const products = AllproBrandPRoducts.slice(5, 9);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="w-5 h-10 bg-red-600 rounded"></div>
          <h2 className="text-2xl md:text-3xl font-bold">
            Best Selling Products
          </h2>
        </div>

        <button className="hidden md:flex items-center bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-md transition-colors duration-300">
          View All <FaArrowRight className="ml-2" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() =>
              navigate(`/ProductDetails/${product.id}`, { state: product })
            }
            className="group bg-white overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="relative bg-gray-100 h-48 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply p-4"
              />

              <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    itemLiked(
                      product.id,
                      product.image,
                      product.name,
                      product.currentPrice
                    );
                  }}
                >
                  <AiOutlineHeart
                    className={`h-6 w-6 transition-colors duration-300 ${
                      likedItems.includes(product.id)
                        ? "text-red-500"
                        : "text-gray-700"
                    }`}
                  />
                </button>

                <button
                  className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/ProductDetails/${product.id}`, {
                      state: product,
                    });
                  }}
                >
                  <AiOutlineEye className="h-5 w-5 text-gray-700" />
                </button>
              </div>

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
                className="absolute hid bottom-0 left-0 right-0 bg-black text-white py-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-b-xl"
              >
                Add To Cart
              </button>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2 line-clamp-1">
                {product.name}
              </h3>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-red-600 font-bold">
                  ${product.currentPrice}
                </span>
                {product.originalPrice && (
                  <span className="text-gray-500 line-through text-sm">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="fill-current" />
                  ))}
                </div>
                <span className="text-gray-500 text-sm ml-2">
                  ({product.reviews})
                </span>
              </div>
            </div>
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
              className=" w-full mt-3 rounde dhika hidden bg-black text-white py-2  rounded-b-xl
              "
            >
              Add To Cart
            </button>
            
          </div>
        ))}
      </div>

      <div className="md:hidden text-center">
        <button className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-md transition-colors duration-300 flex items-center justify-center mx-auto">
          View All <FaArrowRight className="ml-2" />
        </button>
      </div>
    </div>
  );
};

export default BestSellingProducts;
