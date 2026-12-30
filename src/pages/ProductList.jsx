import React from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import ProductCard from "../components/ProductCard";

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedcategory, setSelectedcategory] = useState("All");
  const { products } = useCart()

  const filterProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedcategory === "All" || product.category === selectedcategory

    return matchesCategory && matchesSearch;
  });
  

  

  
  return (
    <>
      <div className="container mx-auto px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <SearchFilter searchTerm = {searchTerm}   setSearchTerm={setSearchTerm} />
        <CategoryFilter selectedcategory={selectedcategory} setSelectedcategory={setSelectedcategory} />

        <h2 className="mx-auto px-1 pt-6 text-xl font-bold text-slate-900 sm:px-0 sm:pt-8 sm:text-2xl">
          Featured Gear ({products.length} Items){" "}
        </h2>

        <div className="mt-5 grid grid-cols-1 items-stretch justify-center gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
          {filterProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductList;
