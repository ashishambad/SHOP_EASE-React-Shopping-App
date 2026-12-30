import React from "react";
import { Link, useParams } from "react-router-dom";
import { initialProducts } from "../data/Product";
import { useState, useEffect } from "react";
import { ChevronLeft, Tag, Zap, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {

  const {addToCart} = useCart()

  
  const { id } = useParams();

  const [product, setproduct] = useState();

  useEffect(() => {
    setproduct(initialProducts.find((data) => data.id == id));
  }, [id]);


  return (
    <>
      <div className="container mx-auto my-6 min-h-[calc(100vh-10rem)] rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:my-8 sm:p-6 md:px-8">
        <Link to={"/"}>
          <button className="mb-8 flex cursor-pointer items-center text-base font-medium text-slate-500 transition-colors duration-150 hover:text-indigo-600 sm:mb-10 sm:text-lg">
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span>Back to All products</span>
          </button>
        </Link>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="w-full">
            <img
              src={product?.image}
              alt={product?.name}
              className="mx-auto h-64 w-full max-w-lg rounded-xl border border-slate-200 object-cover shadow-sm sm:h-80 lg:h-[400px]"
            />
          </div>

          <div className="flex flex-col">
            <div>
              <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                {product?.name}
              </h1>
            </div>

            <p className="mb-6 text-2xl font-bold text-indigo-600 sm:text-3xl">
              ₹{product?.price.toFixed(2)}
            </p>

            <h2 className="mb-3 flex items-center space-x-2 border-b border-slate-200 pb-3 text-lg font-semibold text-slate-800 sm:text-xl">
              <Tag className="h-5 w-5 text-indigo-600" />
              <span>Product Overview</span>
            </h2>

            <p className="mb-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {product?.description}
            </p>

            <ul className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700 sm:p-5">
              <li className="flex items-center space-x-3 text-sm sm:text-base">
                <Zap className="h-5 w-5 shrink-0 text-indigo-600" />
                <span>High-Quality, Professional Grade Materials</span>
              </li>

              <li className="flex items-center space-x-3 text-sm sm:text-base">
                <Zap className="h-5 w-5 shrink-0 text-indigo-600" />
                <span>Comprehensive 1-Year Manufacturer Warranty</span>
              </li>

              <li className="flex items-center space-x-3 text-sm sm:text-base">
                <Zap className="h-5 w-5 shrink-0 text-indigo-600" />
                <span>Immediate Shipping for In-Stock Items</span>
              </li>
            </ul>

            <div 
            
            className="mt-6 flex w-full flex-col items-center justify-center space-y-3 sm:mt-8">
              <button 
              onClick={()=>addToCart(product)}
              className="flex w-full cursor-pointer items-center justify-center space-x-2 rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors duration-200 hover:bg-indigo-700">
                <ShoppingCart className="w-6 h-6" />
                <span>Add to Cart</span>
              </button>


              <Link to={'/'}
              className="w-full rounded-lg border border-indigo-200 py-3 text-center font-semibold text-indigo-700 transition-colors duration-200 hover:bg-indigo-50">
                  Keep Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
