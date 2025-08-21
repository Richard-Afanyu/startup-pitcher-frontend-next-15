import React from "react";
import Search from "./Search";

const HomeBanner = () => {
  return (
    <div className="bannerBackground">
      <div className="flex flex-col items-center max-w-[80%] md:max-w-[640px] lg:max-w-[768px] xl:max-w-[1024px] gap-3 justify-center">
        {/* yellow button */}
        <div className="bg-yellow-500 relative rounded-[5px] w-fit">
          <div className=" py-2 px-4">
            <div className="">
              <span className="font-bold text-sm">PITCH, VOTE AND GROW</span>
            </div>
          </div>
        </div>
        <div className="bg-black text-white py-4 px-2 w-fit">
          <h2 className=" text-4xl text-center font-bold">
            PITCH YOUR STARTUP, CONNECT WITH ENTREPRENEURS
          </h2>
        </div>
        <p className="text-white font-semibold">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtua Competitions
        </p>
        {/* search container */}
        <Search />
      </div>
    </div>
  );
};

export default HomeBanner;
