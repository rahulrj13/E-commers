import React from "react";
import { FaHeart, FaShoppingCart, FaTrash, FaEye } from "react-icons/fa";
import { FaStar} from "react-icons/fa";
const Wishlist = ({ like, setLike }) => {
  const removeItem = (id) => {
    setLike((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="p-5 bg-zinc-100">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Wishlist ({like.length})
        </h1>
      </div>

      <div className="p-4">
        <div className="flex w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto">
            {like.length === 0 ? (
              <p className="text-center col-span-full text-gray-600">
                Your wishlist is empty ❤️
              </p>
            ) : (
              like.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md p-4 relative group"
                >
                  <div className="relative mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-contain"
                    />

                    <div className="absolute top-2 right-2 flex flex-col space-y-2">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="bg-white p-2 rounded-full shadow-md hover:bg-red-100 transition-colors"
                      >
                        <FaTrash className="text-red-600 text-sm" />
                      </button>
                      <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors">
                        <FaEye className="text-gray-600 text-sm" />
                      </button>
                    </div>

                    <button className="absolute bottom-0 left-0 right-0 bg-black text-white py-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <FaShoppingCart className="mr-2" /> Add To Cart
                    </button>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-red-600 font-bold">
                        ${item.currentPrice}
                      </span>
                      {item.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">
                          ${item.originalPrice}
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
                        ({item.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
