import { Home, ShoppingCart } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartCount } = useCart();
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-900 shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6">
        <Link to={"/"}>
          <div className="flex cursor-pointer items-center space-x-2 sm:space-x-3">
            <Home className="h-7 w-7 text-indigo-600 sm:h-8 sm:w-8" />
            <h1 className="text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
              Shop <span className="text-indigo-600">EASE</span>
            </h1>
          </div>
        </Link>

        <nav className="flex items-center space-x-4">
          <Link
            to={"/cart"}
            className="relative cursor-pointer rounded-lg border border-slate-200 bg-slate-50 p-2.5 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50"
          >
            <ShoppingCart className="h-5 w-5 text-indigo-600 sm:h-6 sm:w-6" />
            {cartCount > 0 && <span className="absolute right-0 top-0 inline-flex h-5 min-w-5 -translate-y-1/2 translate-x-1/2 transform items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-bold leading-none text-white">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
