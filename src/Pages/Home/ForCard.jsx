import React from "react";
import AllproBrandPRoducts from "../../Data/Items";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ForCard = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const containerRef = React.useRef(null);

  // ✅ Ensure price is always numeric
  const addToCart = (id, image, name, price) => {
    const numericPrice = Number(String(price).replace(/[^0-9.]/g, "")); // remove ₹ or any text

    const obj = {
      id,
      image,
      name,
      price: numericPrice,
      quantity: 1,
      subtotal: numericPrice,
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

  const forItems = AllproBrandPRoducts.slice(20, 32);
  const chunkedItems = chunkArray(forItems, 4);

  return (
    <>
      <div className="relative">
        <div
          ref={containerRef}
          className="grid grid-cols-3  bg-gray-100 p-3 bnd"
        >
          {chunkedItems.map((chunk, index) => (
            <div
              key={index}
              className="grid grid-cols-2   bg-white  mx-3  shadow rounded "
            >
              {chunk.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/ProductDetails/${item.id}`)}
                  className="  my-3 relative group   cursor-pointer flex flex-col items-center"
                >
                  <div className="w-36  h-44 flex items-center justify-center  rounded">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="mix-blend-multiply max-w-full max-h-full object-contain"
                    />
                  </div>

                  <h3 className="text-sm font-semibold text-center mt-2">
                    {item.name.slice(0, 15)}
                  </h3>
                  <p className="text-red-600 font-bold mb-4">{item.price}</p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item.id, item.image, item.name, item.price);
                    }}
                    className="absolute bottom-0 left-0 right-0 bg-black text-white py-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-b-xl"
                  >
                    Add To Cart
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Responsive grid for bigger screens */}
      <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-9 p-6 bg-gray-100 rounded-xl hidden crd2">
        {forItems.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/ProductDetails/${item.id}`)}
            className="bg-white group cursor-pointer flex flex-col items-center shadow-md hover:shadow-xl rounded-2xl transition-transform duration-300 hover:scale-105"
          >
            <div className="w-44 h-44 flex items-center justify-center bg-gray-50 rounded-t-2xl overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="max-w-full max-h-full object-contain mix-blend-multiply p-3"
              />
            </div>

            <div className="p-4 w-full flex flex-col items-center text-center">
              <h3 className="text-base font-semibold line-clamp-1">
                {item.name}
              </h3>
              <p className="text-red-600 font-bold text-lg mt-1">
                {item.price}
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(item.id, item.image, item.name, item.price);
              }}
              className="w-full flex items-center justify-center gap-2 bg-black text-white py-2 rounded-b-2xl font-medium hover:bg-gray-800 transition-colors"
            >
              <FaShoppingCart /> Add To Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

function chunkArray(array, size) {
  const chunked = [];
  for (let i = 0; i < array.length; i += size) {
    chunked.push(array.slice(i, i + size));
  }
  return chunked;
}

export default ForCard;
