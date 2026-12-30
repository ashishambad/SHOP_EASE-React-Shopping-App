import { Search } from "lucide-react";
import React from "react";

const SearchFilter = ({searchTerm, setSearchTerm}) => {
  return (
    <>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
          <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400" />
          <input
            type="text"
            placeholder="Search high-performance electronics by name and feature..."
            className="w-full bg-transparent p-3.5 text-base text-slate-900 outline-none placeholder:text-slate-400"
            aria-label="Search Products"
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}

          />
        </div>
      </div>
    </>
  );
};

export default SearchFilter;
