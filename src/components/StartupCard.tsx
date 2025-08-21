import React from "react";
import { StartupInfoType } from "../../types";
import { View } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const StartupCard = ({ startup }: { startup: StartupInfoType }) => {
  const {
    date,
    id,
    views,
    username,
    details,
    userImage,
    title,
    startupImage,
    category,
    pitch,
  } = startup;
  return (
    <div className="border-4 border-black shadow-md rounded-2xl py-2 px-2">
      {/* top */}
      <div className="flex items-center justify-between">
        <p className="font-sm bg-pink-200 rounded-full px-2 font-semibold">
          {date}
        </p>
        <div className="flex items-center gap-1 text-sm">
          <View size={18} />
          <span>{views}</span>
        </div>
      </div>
      {/* middle */}
      <div>
        {/* top */}
        <div className="flex items-center justify-between mt-4">
          <div>
            <Link href={`/profile/${id}`} className="text-sm">
              {username.toUpperCase()}
            </Link>
            <h3 className="font-semibold text-xl">{title.toUpperCase()}</h3>
          </div>
          <Link href={`/profile/${id}`}>
            <Image
              src={userImage}
              alt="user profile image"
              width={30}
              height={30}
              className="rounded-full object-cover"
            />
          </Link>
        </div>
        {/* bottom */}
        <div className="mt-2">
          <p className="line-clamp-2">{details}</p>
        </div>
      </div>
      {/* image section */}
      <div className="relative h-[150px] w-full mt-2">
        <Image
          src={startupImage}
          alt="startup image"
          fill
          className="rounded-xl object-cover"
        />
      </div>
      {/* bottom section */}
      <div className="flex items-center justify-between mt-3">
        <span className="font-semibold text-sm">{category.toUpperCase()}</span>
        <Link
          href={`/startups/${id}`}
          className="bg-black text-white font-semibold text-sm rounded-full px-4 py-2"
        >
          Details
        </Link>
      </div>
    </div>
  );
};

export default StartupCard;
