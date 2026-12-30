import { Tag } from "lucide-react";
import React from "react";
import { initialProducts } from "../data/Product";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((p) => p.category)),
];

const CategoryFilter = ({selectedcategory, setSelectedcategory}) => {
  

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6">
        <Tag className="mr-1 hidden h-5 w-5 text-indigo-600 sm:block" />
        {availableCategories.map((category) => (
          <button
          onClick={()=>setSelectedcategory(category)}

            key={category}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${selectedcategory === category ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"} `}
          >
            {category}
          </button>
        ))}
      </div>
    </>
  );
};

export default CategoryFilter;
