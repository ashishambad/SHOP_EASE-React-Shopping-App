import { ShoppingCart } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {

  const {addToCart} = useCart()
  return (
    <> 
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
        <Link
          to={`/product/${product.id}`}
          className="relative cursor-pointer overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-48 w-full object-cover object-center transition duration-300 group-hover:scale-[1.02] sm:h-52"
          />
          <div className="absolute bottom-0 left-0 rounded-tr-lg bg-indigo-600 px-4 py-2 text-lg font-bold text-white">
            ₹{product.price.toFixed(2)}
          </div>
        </Link>

        <div className="flex grow flex-col p-5 pb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="mb-1 line-clamp-1 cursor-pointer text-xl font-bold text-slate-900 transition-colors duration-200 hover:text-indigo-600">
              {product.name}
            </h3>
          </Link>
        </div>

        <p className="mb-4 line-clamp-3 px-5 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>


        <div className="mb-4 flex items-center px-5 text-xs text-slate-500">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium">
            {product.category}
          </span>
        </div>

        <button 
        onClick={()=>addToCart(product)}
        className="mx-auto mb-5 flex w-[calc(100%-2.5rem)] cursor-pointer items-center justify-center space-x-2 rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors duration-200 hover:bg-indigo-700">
          <ShoppingCart className="h-5 w-5"/>
          <span>Add to Cart</span>
        </button>
      </div>
    </>
  );
};

export default ProductCard;
