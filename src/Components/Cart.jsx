import React, { useState } from "react";
import { FaArrowLeft, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: newQuantity,
              subtotal: item.price * newQuantity,
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    if (couponCode.trim().toLowerCase() === "rahul10") {
      setDiscount(0.1); 
      alert("🎉 Coupon Applied Successfully (10% off)");
    } else {
      setDiscount(0);
      alert("❌ Invalid Coupon Code");
    }
  };

  const updateCart = () => {
    alert("✅ Cart Updated!");
  };

  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 0;
  const total = subtotal - subtotal * discount + shipping;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
  
      <div className="mb-8">
        <nav className="text-sm text-gray-600">
          <span className="text-gray-900"><NavLink to="/">
            Home
          </NavLink></span> / <span>Cart</span>
        </nav>
      </div>


      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cart</h1>

 
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="hidden md:grid grid-cols-12 gap-4 bg-gray-100 px-6 py-4 font-semibold text-gray-700">
          <div className="col-span-5">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-2 text-center">Quantity</div>
          <div className="col-span-2 text-center">Subtotal</div>
          <div className="col-span-1"></div>
        </div>

        {cart.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            🛒 Your cart is empty
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-4 p-6 border-b border-gray-200 items-center"
            >
       
              <div className="col-span-12 md:col-span-5 flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain"
                />
                <span className="font-medium">{item.name}</span>
              </div>

              
              <div className="col-span-4 md:col-span-2 text-center">
                <span className="md:hidden text-gray-600 mr-2">Price:</span>
                <span className="font-medium">₹{item.price}</span>
              </div>

        
              <div className="col-span-4 md:col-span-2">
                <div className="flex items-center justify-center space-x-3 ">
                  <span className="md:hidden text-gray-600 mr-2">Qty:</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <FaMinus className="text-xs" />
                  </button>
                  <span className="w-8 text-center font-medium">
                    {item.quantity.toString().padStart(2, "0")}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <FaPlus className="text-xs" />
                  </button>
                </div>
              </div>

             
              <div className="col-span-4 md:col-span-2 text-center">
                <span className="md:hidden text-gray-600 mr-2">Subtotal:</span>
                <span className="font-medium">₹{item.subtotal}</span>
              </div>

           
              <div className="col-span-12 md:col-span-1 flex justify-center md:justify-end mt-4 md:mt-0">
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:text-red-800 transition-colors"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

  
      <div className="flex flex-col md:flex-row justify-between mb-8 gap-4">
        <NavLink
          to="/"
          className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Return To Shop
        </NavLink>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex">
            <input
              type="text"
              placeholder="Coupon Code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-500 flex-grow"
            />
            <button
              onClick={applyCoupon}
              className="px-4 bg-red-600 text-white rounded-r-md hover:bg-red-700 transition-colors"
            >
              Apply
            </button>
          </div>
          <button
            onClick={updateCart}
            className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Update Cart
          </button>
        </div>
      </div>

      
      <div className="bg-white rounded-lg shadow-md p-6 max-w-md ml-auto">
        <h2 className="text-xl font-bold mb-6">Cart Total</h2>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">{subtotal}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount (10%):</span>
              <span>-₹{(subtotal * discount).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping:</span>
            <span className="font-medium">Free</span>
          </div>
          <div className="flex justify-between border-t border-gray-200 pt-4">
            <span className="text-gray-600 font-semibold">Total:</span>
            <span className="font-bold">₹{total.toFixed(2)}</span>
          </div>
        </div>

        <button className="w-full bg-red-600 text-white py-4 px-6 rounded-md hover:bg-red-700 transition-colors font-medium">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
