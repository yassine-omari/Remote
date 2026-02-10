"use client";
import React from 'react'
import HoverSwapButton from './HoverSwapButton'
import Link from "next/link";


const FloatingWidget = () => {
    return (
        <div className=" w-[180px] fixed bottom-6 right-6 z-50 gap-1 flex flex-col items-center justify-center">
            <div className="w-full h-auto bg-white rounded-[12px] shadow-lg p-4 flex flex-col items-center justify-center text-center text-sm">
                We're always making our templates better!
            </div>
            <HoverSwapButton
                label={
                    <div className="flex flex-row items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" color="rgb(255, 255, 255)" className="select-none w-[16px] h-[16px] inline-block fill-white text-white shrink-0"><g color="rgb(255, 255, 255)" weight="regular"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,72h64a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm80,48H40a8,8,0,0,0,0,16h80a8,8,0,0,0,0-16Zm128-40c0,36.52-50.28,62.08-52.42,63.16a8,8,0,0,1-7.16,0C186.28,206.08,136,180.52,136,144a32,32,0,0,1,56-21.14A32,32,0,0,1,248,144Zm-16,0a16,16,0,0,0-32,0,8,8,0,0,1-16,0,16,16,0,0,0-32,0c0,20.18,26.21,39.14,40,46.93C205.79,183.15,232,164.19,232,144Z"></path></g></svg>
                        <span>See changelog</span>
                    </div>}
                className=" w-full bg-black shadow-lg rounded-[12px] flex flex-row items-center justify-center text-center text-white text-sm  "
            />
            <div className="w-full h-auto bg-white rounded-[12px] shadow-lg p-4 flex flex-col items-center justify-center text-center text-sm">Like this template? 🙌</div>
            <HoverSwapButton
                label={"Grab yours! →"}
                className=" w-full bg-[#E5FF98] shadow-lg rounded-[12px] flex flex-row items-center justify-center text-center text-black text-sm  "
            />
            <div className=" h-auto bg-white rounded-[10px] shadow-lg p-2 flex flex-col self-end justify-center text-center text-sm mt-4 ">
                <Link
                    className="flex items-center gap-2 select-none"
                    href="https://www.framer.com/"
                >
                    <svg
                        viewBox="0 0 16 24"
                        className="w-4 h-4 fill-black"
                    >
                        <path d="M16 0 L16 8 L8 8 L0 0 Z M0 8 L8 8 L16 16 L8 16 L8 24 L0 16 Z" />
                    </svg>
                    <span>Made in Framer</span>

                </Link>
            </div>
        </div>

    )
}

export default FloatingWidget
