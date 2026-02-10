"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import HoverSwapButton from "../HoverSwapButton";

const FeaturesSmall = () => {
  const ref = useRef(null);

  // ONE trigger for all shapes
  const isInView = useInView(ref, {
    once: true,
    amount: 0,
  });

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-[1200px] px-6 "
    >
      <div className="relative h-[120px] w-full">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-[200px] w-[200px]">

            {/* Triangle */}
            <motion.img
              src="/triangle.svg"
              alt="Triangle"
              className="absolute left-1/2 top-1/2 h-[60px] w-[60px]
                         -translate-x-1/2 -translate-y-1/2"
              animate={{
                x: isInView ? 0 : -160,
                y: isInView ? 0 : -120,
                rotate: isInView ? 0 : -25,
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />

            {/* Circle */}
            <motion.img
              src="/circle.svg"
              alt="Circle"
              className="absolute left-1/2 top-1/2 h-[60px] w-[60px]
                         -translate-x-1/2 -translate-y-1/2"
              animate={{
                x: isInView ? 0 : 160,
                y: isInView ? 0 : -110,
                rotate: isInView ? 0 : 20,
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />

            {/* Square */}
            <motion.img
              src="/square.svg"
              alt="Square"
              className="absolute left-1/2 top-1/2 h-[60px] w-[60px]
                         -translate-x-1/2 -translate-y-1/2"
              animate={{
                x: isInView ? 0 : 0,
                y: isInView ? 0 : 140, // reduced so it doesn't feel late
                rotate: isInView ? 0 : 30,
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />

          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[800px] flex flex-col items-center justify-center gap-6 text-center">
        <h1 className="mx-auto text-center text-4xl font-medium tracking-tight leading-[1.05]">
          <span className="inline-block mr-2"> Everything you </span>
          <span className="block mt-1" >
            <span> need, all in  </span>
            <h2 className="relative inline-block">
              <span className="relative z-10">one place</span>
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[60%] z-[1] block h-[19.2px] w-[110%] -translate-x-1/2 -translate-y-[40%] pointer-events-none"
                style={{
                  background: "rgb(224, 255, 130)",
                  WebkitMaskImage: 'url("/oneplaceimg.png")',
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskSize: "100% 100%",
                  WebkitMaskPosition: "center",
                  maskImage: 'url("/oneplaceimg.png")',
                  maskRepeat: "no-repeat",
                  maskSize: "100% 100%",
                  maskPosition: "center",
                }}
              />
            </h2>

          </span>
        </h1>
        <HoverSwapButton
          label={
            <div className="flex flex-row items-center justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                aria-hidden="true"
                className="
    
    w-[16px]
    h-[16px]
    inline-block
    flex-shrink-0
    select-none
    fill-white
    text-white
  "
              >
                <path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" />
              </svg>

              <span>Get a Demo</span>
            </div>}
          className=" bg-black shadow-lg rounded-lg flex flex-row items-center justify-center text-center text-white text-sm  "
        />
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
        <div className="flex flex-col items-start justify-start gap-4">
          <div className="border border-black/10 px-2 py-1 rounded-2xl w-full h-[220px] flex items-center justify-center">


          </div>
          <div className="flex flex-col items-start justify-start gap-4 max-w-[300px]">
            <h2 className="mt-2 text-2xl font-medium flex flex-row items-center gap-2">
              <span>
                Goal management
              </span>
              <span className="bg-[#E5FF98] text-xs font-medium px-2 py-1 rounded-full">
                New!
              </span>
            </h2>
            <p className="text-sm text-gray-600"> See all the steps you need to draft goals, gather input and drive innovation. </p>
            <HoverSwapButton className="bg-white text-black border border-black/10" label="Learn more" />
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-4">
          <div className="border border-black/10 px-2 py-1 rounded-2xl w-full h-[220px] flex items-center justify-center">


          </div>
          <div className="flex flex-col items-start justify-start gap-4 max-w-[300px]">
            <h2 className="mt-2 text-2xl font-medium flex flex-row items-center gap-2">Real-time updates</h2>
            <p className="text-sm text-gray-600"> Drive focus and progress with real-time status updates. </p>
            <HoverSwapButton className="bg-white text-black border border-black/10" label="Learn more" />
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-4">
          <div className="border border-black/10 px-2 py-1 rounded-2xl w-full h-[220px] flex items-center justify-center">


          </div>
          <div className="flex flex-col items-start justify-start gap-4 max-w-[300px]">
            <h2 className="mt-2 text-2xl font-medium flex flex-row items-center gap-2">High-level customization</h2>
            <p className="text-sm text-gray-600"> Choose from pre-built pipeline templates, or create custom interview steps.</p>
            <HoverSwapButton className="bg-white text-black border border-black/10" label="Learn more" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSmall;
