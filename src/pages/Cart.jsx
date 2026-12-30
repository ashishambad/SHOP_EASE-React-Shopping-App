import React from "react";

import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import cartItem from "../components/CartItem";

import { ShoppingCart, ChevronLeft, Zap } from "lucide-react";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart();
  return (
    <>
      <div className="container mx-auto px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mb-6 flex items-center sm:mb-8">
          <Link
            to={"/"}
            className="flex items-center text-base font-medium text-slate-500 transition-colors duration-150 hover:text-indigo-600 sm:text-lg"
          >
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span>Back to Store</span>
          </Link>
        </div>

        <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:mb-8 sm:text-4xl">
          Shopping Cart ({cartCount})
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-20 lg:col-span-1 sm:p-7">
            <h3 className="mb-5 flex items-center space-x-2 border-b border-slate-200 pb-3 text-2xl font-bold text-slate-900">
              <div className="flex justify-between">
                <span className="h-6 w-6 text-indigo-600">₹</span>
                <span>Order Total</span>
              </div>
            </h3>

            <div className="space-y-4 text-slate-600">
              <div className="flex justify-between text-base sm:text-lg">
                <span>SubTotal:</span>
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
                  Estimated Total
                </span>
                <span className="text-lg font-bold text-indigo-600 sm:text-xl">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link 
            to={"/checkout"}
            className="mt-7 flex w-full cursor-pointer items-center justify-center space-x-2 rounded-lg bg-indigo-600 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 sm:text-lg">
              <Zap className="w-6 h-6" />
              <span>Proceed Securely</span>
            </Link>

            <p className="mt-4 text-center text-xs text-slate-500">
              All transactions are encrypted and secure.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
