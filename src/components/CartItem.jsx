import React from "react";
import { useCart } from "../context/CartContext";

import { X } from "lucide-react";

const CartItem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  const increaseQ = () => addToCart(item);
  const descreaseQ = () => removeFromCart(item.id);

  return (
    <div
      className="mb-4 flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:border-indigo-200 sm:flex-row sm:p-6"
    >
      <div className="flex w-full items-center space-x-4 sm:w-auto">
        <img
          src={item.image}
          alt={item.name}
          className="h-20 w-20 rounded-lg border border-slate-200 object-cover sm:h-24 sm:w-24"
        />
        <div className="grow">
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900 sm:text-xl">
            {item.name}
          </h3>

          <p className="text-base font-semibold text-indigo-600 sm:text-lg">
            ₹{item.price.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex w-full items-center justify-between space-x-4 sm:mt-0 sm:w-auto sm:justify-end">
        <div
          className="flex items-center overflow-hidden rounded-lg border border-slate-200"
        >
          <button
            onClick={descreaseQ}
            className="flex h-9 w-9 items-center justify-center bg-slate-50 p-2 text-slate-600 transition-colors duration-150 hover:bg-slate-100"
          >
            -
          </button>
          <span className="bg-white px-3 text-base font-semibold text-slate-900">
            {item.quantity}
          </span>
          <button
            onClick={increaseQ}
            className="flex h-9 w-9 items-center justify-center bg-slate-50 p-2 text-slate-600 transition-colors duration-150 hover:bg-slate-100"
          >
            +
          </button>
        </div>
        <p className="hidden w-24 text-right font-semibold text-slate-900 md:block">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>
        <button onClick={()=>removeFromCart(item.id, true)}
        className="rounded-lg bg-rose-50 p-2.5 text-rose-600 transition-colors duration-150 hover:bg-rose-100"
          >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;