import React from 'react'
import HoverSwapButton from '../HoverSwapButton'

const Banner = () => {
    return (
        <section className='relative w-full max-w-[1200px] px-6 mx-auto flex items-center justify-center '>
            <div className='bg-dots-linear w-full h-[450px] rounded-2xl flex flex-col items-center justify-center gap-6'>
                <div className='flex flex-row items-center justify-center gap-2'>
                    <span className='w-4 h-4 rouded-xl flex items-center justify-center bg-[#E5FF98]'>
                        <svg
                            viewBox="0 0 11 11"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3 w-3 text-black"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M7.949 5.5c1.352 0 2.448 1.098 2.448 2.451 0 1.354-1.096 2.452-2.448 2.452H3.051C1.699 10.403.603 9.305.603 7.951c0-1.353 1.096-2.451 2.448-2.451-1.352 0-2.448-1.098-2.448-2.451C.603 1.695 1.699.597 3.051.597h4.898c1.352 0 2.448 1.098 2.448 2.452 0 1.353-1.096 2.451-2.448 2.451Z" />
                        </svg>
                    </span>
                    <span className='text-md font-medium uppercase'>Automate with Remote</span>

                </div>
                <div className='flex flex-col items-center justify-center gap-6 '>
                    <h1 className='text-4xl md:text-5xl font-medium'>
                        Start for free today.
                    </h1>
                    <h2 className='flex flex-row gap-4 items-center justify-center text-md font-normal' >
                        <span className='flex flex-row gap-2 items-center justify-center'>
                            <span>
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-black"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                </svg>

                            </span>
                            <span>Try 30 days</span>
                        </span>
                        <span className='flex flex-row gap-2 items-center justify-center'>
                            <span>
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-black"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                </svg>

                            </span>
                            <span>It's free</span>
                        </span>
                    </h2>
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
                        className=" bg-black shadow-lg rounded-xl flex flex-row items-center justify-center text-center text-white text-sm  "
                    />
                </div>


            </div>

        </section>
    )
}

export default Banner