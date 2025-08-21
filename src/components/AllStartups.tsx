"use client";

import { useSearchValueContext } from "@/context/SearchValueContext";
import React, { useState } from "react";
import { StartupData } from "@/data";
import { StartupInfoType } from "../../types";
import StartupCard from "./StartupCard";

const AllStartups = () => {
  const searchValue = useSearchValueContext((state) => state.searchValue);
  const [startupData, setStartupData] = useState(StartupData);
  const filteredStartup = StartupData.filter(
    (item: StartupInfoType) =>
      item.title.startsWith(searchValue.toLowerCase()) ||
      item.username.startsWith(searchValue) ||
      item.category.startsWith(searchValue)
  );

  return (
    <div className="mt-6">
      <div className="max-w-[1024px] mx-auto px-[20px] md:px-[30px] lg:px-[40px]">
        <div className="mb-3">
          {searchValue !== "" ? (
            <h2 className="font-bold text-xl">
              Showing results for "{searchValue}"
            </h2>
          ) : (
            <h2 className="font-bold text-xl">All Startups</h2>
          )}
        </div>
        {/* startups section */}
        <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-3">
          {searchValue == ""
            ? startupData.map((startup: StartupInfoType) => (
                <div key={startup.id}>
                  <StartupCard startup={startup} />
                </div>
              ))
            : filteredStartup.map((startup: StartupInfoType) => (
                <div key={startup.id}>
                  <StartupCard startup={startup} />
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default AllStartups;
