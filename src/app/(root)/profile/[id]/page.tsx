import { StartupData, UserInfo } from "@/data";
import Image from "next/image";
import React from "react";
import { StartupInfoType, UserType } from "../../../../../types";
import StartupCard from "@/components/StartupCard";

const ProfilePage = () => {
  return (
    <div className="max-w-[1024px] mx-[20] md:mx-[30px] lg:mx-auto mt-12 grid grid-cols-5 md:grid-cols-8 gap-4">
      {/* profile card */}
      <div className="bg-pink-600 col-span-2 flex justify-center flex-col items-center border-4 border-black rounded-2xl gap-8 max-h-fit">
        {/* card name */}
        <div className="w-full relative bg-black -rotate-6 border-4 border-black rounded-xl h-[40px] -mt-7">
          <div className="bg-white border-4 h-[40px] border-black w-full rounded-xl absolute top-0 left-0 rotate-6 flex items-center justify-center">
            <span className="font-bold">SUJATA</span>
          </div>
        </div>
        {/* card contents */}
        <div className="flex flex-col gap-3 justify-center items-center">
          <Image
            src="/assets/friends/friend1.jpg"
            alt="profile image"
            width={110}
            height={110}
            className="rounded-full border-4 border-black"
          />
          <div className="text-center text-white mb-4">
            <h3 className="font-bold text-[18px]">@sujatagunale</h3>
            <span className="text-xs">NextJS Enthusiast</span>
          </div>
        </div>
      </div>

      {/* startups */}
      <div className="col-span-3 md:col-span-6 overflow-x-scroll">
        <h2 className="font-bold text-2xl mb-4">All Startups</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {StartupData.map((startup: StartupInfoType) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
