"use client";

import { Send } from "lucide-react";
import React, { useState } from "react";

interface PitchDataType {
  title: string;
  description: string;
  category: "Tech" | "Food" | "Health";
  image: string;
  pitch: string;
}

const CreatePage = () => {
  const [pitchData, setPitchData] = useState<PitchDataType>({
    title: "",
    description: "",
    category: "Tech",
    image: "",
    pitch: "",
  });

  const handleFillData = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setPitchData((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (pitchData.category !== "Tech") {
      if (pitchData.category !== "Food") {
        if (pitchData.category !== "Health") {
          return window.alert("please enter the right category option");
          setPitchData({
            title: "",
            description: "",
            category: "Tech",
            image: "",
            pitch: "",
          });
        }
      }
    } else {
      window.alert("your pitch info has been submitted successfully!");
      setPitchData({
        title: "",
        description: "",
        category: "Tech",
        image: "",
        pitch: "",
      });
    }
    console.log(pitchData);
  };
  // const handleFillDataPitch =(e: React.ChangeEvent<HTMLTextAreaElement>) => {

  // }
  return (
    <div>
      {/* banner section */}
      <div className="bannerBackground">
        <div className="bg-black text-white py-4 px-2 w-fit">
          <h2 className=" text-4xl text-center font-bold">
            SUBMIT YOUR STARTUP PITCH
          </h2>
        </div>
      </div>
      {/* form section */}
      <form className="max-w-[480px] mx-auto mb-8 flex flex-col gap-6 mt-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-semibold text-sm">
            TITLE
          </label>
          <input
            type="text"
            placeholder="JSM Academy Masterclass"
            id="title"
            name="title"
            value={pitchData.title}
            onChange={(e) => handleFillData(e)}
            className="border-4 border-black rounded-full px-2 py-2 outline-none text-gray-500 font-semibold"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="description" className="font-semibold text-sm">
            DESCRIPTION
          </label>
          <input
            type="text"
            placeholder="Short description of your startup idea"
            id="description"
            name="description"
            value={pitchData.description}
            onChange={(e) => handleFillData(e)}
            className="border-4 border-black rounded-full px-2 py-2 outline-none text-gray-500 font-semibold"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="font-semibold text-sm">
            CATEGORY
          </label>
          <input
            type="text"
            placeholder="Tech, Food, or Health"
            id="category"
            name="category"
            value={pitchData.category}
            onChange={(e) => handleFillData(e)}
            className="border-4 border-black rounded-full px-2 py-2 outline-none text-gray-500 font-semibold"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="image" className="font-semibold text-sm">
            IMAGE LINK
          </label>
          <input
            type="text"
            placeholder="JSM Academy Masterclass"
            id="image"
            name="image"
            value={pitchData.image}
            onChange={(e) => handleFillData(e)}
            className="border-4 border-black rounded-full px-2 py-2 outline-none text-gray-500 font-semibold"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="pitch" className="font-semibold text-sm">
            PITCH
          </label>
          <textarea
            placeholder="JSM Academy Masterclass"
            id="pitch"
            name="pitch"
            value={pitchData.pitch}
            onChange={(e) => handleFillData(e)}
            className="border-4 border-black rounded-2xl px-2 py-2 outline-none text-gray-500 font-semibold h-[150px]"
          />
        </div>
        <button
          type="submit"
          onClick={(e) => handleSubmit(e)}
          className="bg-pink-600 text-white flex gap-2 items-center justify-center font-semibold py-2 border-4 border-black rounded-full outline-none"
        >
          SUBMIT
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default CreatePage;
