import { useState } from "react";
import { useLocation } from "react-router-dom";

const CheckoutPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const location = useLocation();
  const checkoutData = location.state || {};

  const product = checkoutData.product || {};
  const quantity = checkoutData.quantity || 1;

  return (
    <div className="min-h-screen bg-white p-6 flex justify-center items-start">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">
        <div className="shadow-md p-6 rounded-2xl">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 object-contain rounded-md"
                />
                <span>{product.name}</span>
              </div>
              <span>${product.currentPrice}</span>
            </div>

            <hr />

            <div className="flex justify-between text-gray-700">
              <span>Quantity:</span>
              <span>{quantity}</span>
            </div>

            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>${(product.currentPrice || 0) * quantity}</span>
            </div>

            <div>
              Payment Method
              <label className="flex gap-2">
                <select className="border ">
                  <div className="">
                    <option className="" value="">Select Payment</option>
                    <option value="">Google Pay </option>
                    <option value="">Phone Pay</option>
                    <option value="">Paytm</option>
                  </div>
                </select>
              </label>
              <label className="flex gap-2">
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>
            </div>

            <div className="flex gap-2">
              <input
                placeholder="Coupon Code"
                className="border  px-2 w-full"
              />
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 rounded text-nowrap">
                Apply Coupon
              </button>
            </div>
          </div>
        </div>
        <div className="shadow-md p-6 rounded-2xl">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Billing Details</h2>
            <input
              className="border py-2 px-2 w-full"
              placeholder="First Name* "
              required
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Company Name"
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Street Address*"
              required
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Apartment, floor, etc. (optional)"
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Town/City*"
              required
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Phone Number*"
              required
            />
            <input
              className="border py-2 px-2 w-full"
              placeholder="Email Address*"
              type="email"
              required
            />

            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-red-600" />
              <span className="text-sm text-gray-600">
                Save this information for faster check-out next time
              </span>
            </div>
          </div>
          <button className="w-full mt-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl text-lg">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};
export default CheckoutPage;
