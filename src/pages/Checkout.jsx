import React, { useState } from "react";

import { useCart } from "../context/CartContext";
import OrderConfirmation from "../pages/OrderConfirmation";
import { Link } from "react-router-dom";

import { Package, MapPin, Zap } from "lucide-react";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSumbit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  

  if (isConfirmed)
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;

  return (
    <>
      <div className="container mx-auto px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:mb-8 sm:text-4xl">
          Finalize Order
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2">
            <h3 className="mb-6 flex items-center space-x-3 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900 sm:text-2xl">
              <MapPin className="h-6 w-6 text-indigo-600 sm:h-7 sm:w-7" />
              <span>Shipping Information</span>
            </h3>

            <form className="space-y-6" onSubmit={handleSumbit}>
              {Object.keys(deliveryDetails).map((key) => (
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="mb-1 block text-sm font-semibold capitalize text-slate-700"
                  >
                    {key === "zip" ? "Pin Code " : key}
                  </label>
                  <input
                    type={key === "zip" ? "number" : "text"}
                    id={key}
                    name={key}
                    value={deliveryDetails[key]}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:px-5"
                  />
                </div>
              ))}

              <div className="pt-6">
                

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center space-x-2 rounded-lg bg-indigo-600 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 sm:text-lg"
                  >
                    {/* <Zap className="w-6 h-6" /> */}
                    <span>
                      ₹ Pay and Confirm Order (₹{cartTotal.toFixed(2)})
                    </span>
                  </button>
                
              </div>
            </form>
          </div>

          {/* Order Summary in Checkout */}
          <div className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-20 lg:col-span-1 sm:p-7">
            <h3 className="mb-5 flex items-center space-x-2 border-b border-slate-200 pb-3 text-2xl font-bold text-slate-900">
              <Package className="h-6 w-6 text-indigo-600" />

              <span>Summary</span>
            </h3>
            <div className="space-y-4 text-slate-600">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b border-slate-100 pb-2 text-sm sm:text-base"
                >
                  <span className="truncate text-slate-700">{item.name}</span>
                  <span className="font-medium text-indigo-600">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <div className="space-y-4 text-slate-600">
                <div className="flex justify-between text-base sm:text-lg">
                  <span>SubTotal :</span>
                  <span className="font-semibold text-slate-900">
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-base sm:text-lg">
                  <span>Shipping (Express):</span>
                  <span className="font-semibold text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-5">
                  <span className="text-lg font-bold text-slate-900 sm:text-xl">
                    Total Due:
                  </span>
                  <span className="text-xl font-bold text-indigo-600 sm:text-2xl">
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
