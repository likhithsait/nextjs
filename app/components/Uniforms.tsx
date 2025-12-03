"use client";

import Image from "next/image";
import { useState } from "react";

const Uniforms = () => {
  const [bgImage, setBgImage] = useState("/uni1.png");

  return (
    <section className="w-full flex flex-col items-center py-12 bg-white gap-6">
      
      <h2 className="text-5xl font-bold text-black text-center">
        Why Do We Wear Uniforms ?
      </h2>

      <div className="relative w-full max-w-5xl h-[540px] rounded-2xl overflow-hidden">
        <Image
          src={bgImage}
          alt="Uniform Benefits"
          fill
          className="object-cover md:object-cover "
          priority
        />

        <div className="absolute bottom-0 left-0 w-full flex flex-wrap  justify-evenly gap-2 px-3 py-3 md:gap-3 md:p-6 rounded-b-2xl">
          
          <button
            onClick={() => setBgImage("/uni2.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs  rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Promote Equality
          </button>

          <button
            onClick={() => setBgImage("/uni3.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Reduce Peer Pressure
          </button>

          <button
            onClick={() => setBgImage("/uni4.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs  rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Time and Cost Efficient
          </button>

          <button
            onClick={() => setBgImage("/uni1.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs  rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Improve Safety
          </button>

          <button
            onClick={() => setBgImage("/uni6.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Enhance Discipline and Focus
          </button>

          <button
            onClick={() => setBgImage("/uni7.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Foster a Sense of Belonging and School Identity
          </button>

          <button
            onClick={() => setBgImage("/uni1.png")}
            className="px-4 md:px-8 py-1 md:p-5 text-xs rounded-[10px] bg-black/30 backdrop-blur-[10px] text-white   transition hover:bg-gray-50/40 hover:text-black cursor-pointer active:scale-95"
          >
            Encourage Professionalism and Responsibility
          </button>

        </div>
      </div>

    </section>
  );
};

export default Uniforms;
