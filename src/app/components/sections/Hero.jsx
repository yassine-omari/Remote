"use client";
import React from 'react'
import { hover, motion } from 'framer-motion';
import HoverSwapButton from '../HoverSwapButton';

const Hero = () => {
    return (
        <section className="relative flex items-start justify-center mt-[100px] max-w-[1200px] mx-auto px-6">
            <div className="mx-auto max-w-[1200px] px-6 w-full flex flex-col items-center justify-center gap-6">
                <motion.button
                    initial="rest"
                    animate="rest"
                    whileHover="hover"
                    className="relative overflow-hidden flex items-center gap-2 rounded-full border border-black/10 bg-white px-1 py-0.5 text-sm cursor-pointer "
                >
                    {/* background wipe */}
                    <motion.span
                        variants={{
                            rest: { scaleX: 0 },
                            hover: { scaleX: 1 },
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-0 bg-[#E5FF98]"
                    />

                    {/* badge */}
                    <motion.span
                        variants={{
                            rest: { backgroundColor: "#E5FF98", color: "#000" },
                            hover: { backgroundColor: "#000", color: "#fff" },
                        }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="relative z-10 rounded-full text-xs px-1 py-0.5"
                    >
                        New
                    </motion.span>
                    <span className="relative z-10 text-black group-hover:text-white">
                        Announcing our $2.3M Seed Round
                    </span>
                    <motion.span className="relative z-10 inline-flex overflow-hidden w-4 h-4">
                        {/* sizer */}
                        <span className="invisible inline-flex items-center justify-center">
                            →
                        </span>

                        {/* top arrow */}
                        <motion.span
                            variants={{
                                rest: { x: "0%", opacity: 1 },
                                hover: { x: "100%", opacity: 0 },
                            }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="absolute inset-0 inline-flex items-center justify-center"
                        >
                            →
                        </motion.span>

                        {/* bottom arrow */}
                        <motion.span
                            variants={{
                                rest: { x: "-100%", opacity: 0 },
                                hover: { x: "0%", opacity: 1 },
                            }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="absolute inset-0 inline-flex items-center justify-center"
                        >
                            →
                        </motion.span>
                    </motion.span>

                </motion.button>

                <h1 className="mx-auto text-center text-7xl font-medium tracking-tight leading-[1.05] font-weight-[100]">
                    <span className="inline-block mr-2">Say</span>

                    <span className="inline-block mr-2">
                        hello
                    </span>
                    <span className="inline-block mr-2">to</span>
                    <span className="block mt-1">
                        <span className="inline-block mr-2">smarter</span>
                        <span className="inline-block">hiring</span>
                    </span>
                </h1>

                <span className="block mt-2 text-lg text-gray-600">A hiring platform that works the way you do.</span>
                <div className="flex items-center gap-4">
                    <HoverSwapButton className="bg-white text-black border border-black/10 z-10" label="Try for free" />
                    <HoverSwapButton className="bg-black text-white z-10" label="Get a Demo" />
                </div>
                <div className="hidden lg:block absolute block inset-30">
                    <img
                        src="/heroimg.svg"
                        alt=""
                        className="block w-[220px] h-[220px] object-cover object-center"
                    />
                </div>
                <div className="rounded-2xl overflow-hidden">
                    <div className='border border-black/5 px-2 py-1 rounded-2xl'>

                        <div className='border border-black/8 px-2 py-1 rounded-2xl'>

                            <img
                                src="/herotable.avif"
                                alt=""
                                className="block w-full h-full object-cover object-center border border-black/10 rounded-2xl"
                            />
                        </div>
                    </div>
                </div>
                <div className='mt-[40px]'>
                    <span className="block text-md text-gray-600 select-none">16000+ small and medium businesses trust Remote</span>
                </div>
                <div className='flex flex-col gap-1 items-center justify-center'>
                    <div className='flex flex-row gap-8 items-center justify-center'>
                        <div>
                            <p className='font-mono tracking-tight font-light '>bluebird</p>
                        </div>
                        <div>
                            <p className='font-family:"Karma" text-sm'>Galaxy</p>
                        </div>
                        <div className='flex flex-row gap-1 items-center justify-center'>
                            <svg
                                viewBox="0 0 21 21"
                                className="w-5 h-5 text-slate-600"
                                aria-hidden="true"
                            >
                                <path d="M 16.74 5.25 L 20.3 5.25 L 20.303 5.248 C 20.688 5.248 21.003 5.562 21.003 5.948 C 21.003 6.333 20.688 6.648 20.303 6.648 L 16.435 6.648 C 17.642 8.18 18.356 9.861 18.51 11.579 C 18.717 13.862 17.94 15.951 16.271 17.621 C 14.604 19.287 11.84 20.508 8.872 20.883 C 8.248 20.963 7.642 21.002 7.065 21.002 C 4.795 21.002 2.856 20.366 1.745 19.256 C 0.339 17.852 -0.27 15.188 0.115 12.133 C 0.49 9.164 1.711 6.4 3.377 4.733 C 4.869 3.243 6.709 2.451 8.701 2.451 C 8.873 2.451 9.044 2.458 9.212 2.469 C 10.974 2.585 12.758 3.321 14.35 4.573 L 14.35 0.702 C 14.35 0.317 14.665 0.002 15.05 0.002 C 15.436 0.002 15.75 0.317 15.75 0.702 L 15.75 4.263 L 18.757 1.256 C 19.004 1.008 19.498 1.008 19.747 1.256 C 19.878 1.387 19.953 1.565 19.953 1.75 C 19.953 1.935 19.878 2.113 19.747 2.243 Z M 15.277 16.634 C 16.645 15.267 17.282 13.562 17.114 11.707 L 17.11 11.709 C 16.951 9.9 16.033 8.11 14.458 6.539 C 12.852 4.933 10.954 3.984 9.116 3.865 C 8.977 3.855 8.836 3.851 8.696 3.851 C 7.088 3.851 5.593 4.492 4.364 5.724 C 2.932 7.16 1.833 9.682 1.501 12.311 C 1.113 15.405 1.882 17.418 2.733 18.268 C 3.569 19.105 5.19 19.605 7.063 19.605 C 7.581 19.605 8.131 19.567 8.694 19.497 C 11.321 19.165 13.846 18.066 15.277 16.634 Z M 8.05 9.1 C 8.05 10.034 6.65 10.034 6.65 9.1 C 6.65 8.166 8.05 8.166 8.05 9.1 Z M 11.2 12.95 C 11.2 12.564 11.514 12.25 11.9 12.25 C 12.286 12.25 12.6 12.564 12.6 12.95 C 12.6 13.336 12.286 13.65 11.9 13.65 C 11.514 13.65 11.2 13.336 11.2 12.95 Z M 7.35 14.35 C 7.35 15.284 5.95 15.284 5.95 14.35 C 5.95 13.416 7.35 13.416 7.35 14.35 Z" />

                            </svg>

                            <p className=' font-quicksand text-[25px] font-light' >berry</p>
                        </div>
                    </div>
                    <div className='flex flex-row gap-4 items-center justify-center'>
                        <div className='flex flex-row gap-1 items-center justify-center'>
                            <svg
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                                className="w-4 h-4 text-slate-600"
                                fill="currentColor"
                            >
                                <path d="M 13.557 2.502 C 12.145 0.949 10.216 0.102 8.098 0.008 C 6.028 -0.086 4.004 0.667 2.498 2.126 C 0.945 3.537 0.098 5.467 0.004 7.584 C -0.137 11.914 3.251 15.537 7.581 15.679 L 7.863 15.679 C 9.84 15.679 11.722 14.926 13.181 13.561 C 14.687 12.149 15.581 10.22 15.675 8.102 C 15.722 6.032 14.969 4.055 13.557 2.502 Z M 6.404 11.632 C 4.945 11.584 3.816 10.361 3.863 8.949 C 3.91 7.49 5.134 6.361 6.545 6.408 C 8.004 6.455 9.134 7.679 9.087 9.09 C 9.04 10.549 7.863 11.679 6.404 11.632 Z" />
                            </svg>

                            <p className='font-family:"Bree serif"'>chameleon</p>
                        </div>
                        <div>
                            <p>SHIP4450</p>
                        </div>
                    </div>
                </div>



            </div>
        </section>

    )
}

export default Hero