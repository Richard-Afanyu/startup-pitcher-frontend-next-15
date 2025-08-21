"use client";

import { Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  const handleAuthentication = () => {
    setIsLoggedIn((prev) => !prev);
  };

  return (
    <header className="bg-white h-[50px] w-full flex items-center px-3 justify-between">
      <Link href="/">
        <h2 className="font-bold">
          <span className="text-pink-500">YC</span>Directory"
        </h2>
      </Link>
      {isLoggedIn ? (
        <div className="flex items-center gap-4 text-sm font-bold">
          <Link href="/create">Create</Link>
          <button onClick={handleAuthentication}>Logout</button>
          <Image
            src="/globe.svg"
            alt="profile image"
            width={25}
            height={25}
            className="rounded-full object-cover"
          />
        </div>
      ) : (
        <div className="flex items-center gap-2 border-4 rounded-[5px] border-black px-3 py-1 outline-none hover:text-white hover:bg-pink-500 transition-all duration-300 ease-out">
          <Github size={16} />
          <button onClick={handleAuthentication} className="text-sm font-bold">
            Login
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
