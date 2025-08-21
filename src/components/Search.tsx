"use client";

import { useSearchValueContext } from "@/context/SearchValueContext";
import { SearchIcon, X } from "lucide-react";
import React, { useState } from "react";

const Search = () => {
  const searchValue = useSearchValueContext((state) => state.searchValue);
  const setSearchValue = useSearchValueContext((state) => state.setSearchValue);
  const clearSearchValue = useSearchValueContext(
    (state) => state.clearSearchValue
  );

  const handleSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  return (
    <form className="flex items-center justify-between bg-white border-4 px-2 py-1 border-black rounded-3xl w-[80%] max-w-[640px]">
      <input
        type="text"
        placeholder="search Starups..."
        name="search"
        value={searchValue}
        onChange={(e) => setSearchValue(e)}
        className="border flex-1 outline-none font-semibold border-none bg-transparent"
      />
      <div className="flex items-center gap-2">
        {searchValue != "" && (
          <button
            onClick={clearSearchValue}
            className="text-white bg-black rounded-full px-2 py-2"
          >
            <X />
          </button>
        )}
        <button
          type="submit"
          onClick={(e) => handleSearch(e)}
          className="text-white bg-black rounded-full px-2 py-2"
        >
          <SearchIcon />
        </button>
      </div>
    </form>
  );
};

export default Search;
