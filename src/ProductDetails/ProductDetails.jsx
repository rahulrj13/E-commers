import { useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";
import { TbRefresh } from "react-icons/tb";
import { AiOutlineHeart, AiOutlineEye } from "react-icons/ai";
import { toast } from "react-toastify"; // ✅ import toast
import AllproBrandPRoducts from "../Data/Items";

const ProductDetails = ({ cart, setCart, like, setLike }) => {
  const [selectedColor, setSelectedColor] = useState("white");
  const [likedItems, setLikedItems] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const productData =
    location.state ||
    AllproBrandPRoducts.find((item) => String(item.id) === id);

  if (!productData) {
    return (
      <p className="text-center mt-20 text-gray-500 text-lg">
        Product not found 😔
      </p>
    );
  }

  const relatedProducts = AllproBrandPRoducts.filter(
    (item) => item.id !== productData.id
  ).slice(20, 40);

  const handleBuyNow = () => {
    navigate(`/CheckoutPage/${id}`, {
      state: { product: productData, quantity, selectedColor },
    });
  };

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

    setLikedItems((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

      toast.success(
        prev.includes(id)
          ? `${name} removed from wishlist`
          : `${name} added to wishlist ❤️`,
        {
          position: "top-right",
          autoClose: 1100,
          theme: "dark",
        }
      );

      return updated;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {productData.images?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="thumbnail"
                className="w-20 h-20 object-cover rounded-lg border hover:border-red-500 cursor-pointer transition mix-blend-multiply"
              />
            ))}
          </div>
          <div className="flex-1">
            <img
              src={productData.image}
              alt={productData.name}
              className="w-full h-[420px] object-contain rounded-xl bg-gray-50 mix-blend-multiply"
            />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold">{productData.name}</h2>

          <div className="flex items-center gap-2 mt-3">
            {[...Array(productData.rating || 5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400" />
            ))}
            <span className="text-gray-500 text-sm">
              ({productData.reviews || 0} Reviews)
            </span>
            {productData.stock && (
              <span className="ml-3 text-green-600 text-sm font-medium">
                {productData.stock}
              </span>
            )}
          </div>

          <p className="text-red-600 font-bold text-xl mt-4">
            ${productData.currentPrice}
          </p>

          <p className="text-gray-600 mt-2 leading-relaxed">
            {productData.description}
          </p>

          {productData.colors?.length > 0 && (
            <div className="mt-6">
              <p className="font-semibold mb-2">Available Colors:</p>
              <div className="flex gap-3">
                {productData.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-7 h-7 rounded-full border-2 transition ${
                      selectedColor === color
                        ? "border-black scale-110"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-5 mt-8">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                className="px-3 py-2 hover:bg-gray-100"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span className="px-5 font-medium">{quantity}</span>
              <button
                className="px-3 py-2 hover:bg-gray-100"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg font-semibold shadow-md transition"
            >
              Buy Now
            </button>
          </div>

          {/* Delivery Info */}
          <div className="mt-8 space-y-4 border-t pt-5">
            <div className="flex items-center gap-3 text-sm">
              <FiTruck className="text-xl text-gray-700" />
              <p>
                Free Delivery – Enter your postal code for availability check
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <TbRefresh className="text-xl text-gray-700" />
              <p>
                Free 30 Days Delivery Returns.{" "}
                <span className="underline cursor-pointer">Details</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <div className="w-2 h-6 bg-red-500 rounded"></div>
          Related Items
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {relatedProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() =>
                navigate(`/ProductDetails/${prod.id}`, { state: prod })
              }
              className="bg-white relative rounded-lg shadow hover:shadow-lg cursor-pointer overflow-hidden transition"
            >
              <div className="relative group">
                {prod.discount && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{prod.discount}%
                  </div>
                )}
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-44 object-contain p-3 "
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(
                      prod.id,
                      prod.image,
                      prod.name,
                      prod.currentPrice
                    );
                  }}
                  className="absolute hid bottom w-full  bg-black text-white py-2 font-medium  hidden group-hover:block  duration-300 flex items-center justify-center rounded-b-xl"
                >
                  Add To Cart
                </button>
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <button
                    className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      itemLiked(
                        prod.id,
                        prod.image,
                        prod.name,
                        prod.currentPrice
                      );
                    }}
                  >
                    <AiOutlineHeart
                      className={`h-6 w-6 transition-colors duration-300 ${
                        likedItems.includes(prod.id)
                          ? "text-red-500"
                          : "text-gray-700"
                      }`}
                    />
                  </button>
                  <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                    <AiOutlineEye className="h-5 w-5 text-gray-700" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <h4 className="font-semibold text-gray-800 truncate">
                  {prod.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-red-600 font-bold">
                    {prod.currentPrice || prod.price}
                  </span>
                  {prod.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      {prod.originalPrice}
                    </span>
                  )}
                </div>
                <div className="flex items-center mt-2 text-yellow-400 text-sm">
                  {[...Array(prod.rating || 0)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  <span className="text-gray-500 ml-2">
                    ({prod.reviews || 0})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
