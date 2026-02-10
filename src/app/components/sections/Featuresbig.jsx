"use client"
import React from 'react'

const Featuresbig = () => {
    return (
        <section className="relative mx-auto max-w-[1200px] px-6 flex flex-col gap-40">
            <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 items-center '>
                <div className=' order-2 lg:order-1 w-full rounded-2xl bg-[#E5FF98] p-12 flex flex-col gap-2'>
                    <div className='bg-white rounded-3xl w-full mx-auto p-4  flex flex-row items-center justify-between gap-4'>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className=" flex items-center justify-center w-8 h-8 bg-black rounded-full">
                                <svg
                                    viewBox="0 0 19 18"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-black dark:text-white"
                                    fill="currentColor"
                                >
                                    <path d="M13.824 9C16.212 9 18.148 10.944 18.148 13.343C18.148 15.741 16.212 17.685 13.824 17.685H5.176C2.788 17.685 0.852 15.741 0.852 13.343C0.852 10.944 2.788 9 5.176 9C2.788 9 0.852 7.056 0.852 4.657C0.852 2.259 2.788 0.315 5.176 0.315H13.824C16.212 0.315 18.148 2.259 18.148 4.657C18.148 7.056 16.212 9 13.824 9Z" />
                                </svg>

                            </span>
                            <h2 className='text-md font-medium'>Remote</h2>
                        </div>
                        <div className='flex flex-row gap-2 items-center justify-center'>
                            <div className='w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center'>
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-zinc-900 "
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M244 56v48a12 12 0 0 1-12 12H184a12 12 0 1 1 0-24h17.1l-19-17.38a4.6 4.6 0 0 1-.38-.37A76 76 0 1 0 127 204h1a75.53 75.53 0 0 0 52.15-20.72 12 12 0 0 1 16.49 17.45A99.45 99.45 0 0 1 128 228h-1.37A100 100 0 1 1 198.51 57.06L220 76.72V56a12 12 0 0 1 24 0Z" />
                                </svg>
                            </div>
                            <div className='bg-black rounded-4xl py-2 px-4 flex items-center justify-center'>
                                <span className='text-white'>Generate</span>
                            </div>
                        </div>
                    </div>
                    <div className='bg-white rounded-3xl w-full mx-auto p-6  flex flex-col gap-6'>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#E5FF98]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-zinc-900"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M152 116h-12V60h4a28 28 0 0 1 28 28 12 12 0 0 0 24 0 52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56H104a28 28 0 0 1-28-28 12 12 0 0 0-24 0 52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104Zm-40 0a28 28 0 0 1 0-56h4v56Zm40 80H140v-56h12a28 28 0 0 1 0 56Z" />
                                </svg>
                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Alex Marshall</span>
                                <span className='text-sm font-extrathin'>processed a payroll</span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#F2F3F3]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-zinc-600 "
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M228 128a12 12 0 0 1-12 12H140v76a12 12 0 0 1-24 0v-76H40a12 12 0 0 1 0-24h76V40a12 12 0 0 1 24 0v76h76a12 12 0 0 1 12 12Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Alex Marshall</span>
                                <span className='text-sm font-extrathin'>added</span>
                                <span className="flex items-center gap-1.5 rounded-2xl border border-black/5 px-1 ">
                                    <span className="h-6 w-6 overflow-hidden rounded-full">
                                        <img
                                            className="h-full w-full object-cover"
                                            src="/featuresbigimg1.webp"
                                            alt="Henry B."
                                        />
                                    </span>
                                    <span className="text-xs font-medium">
                                        Henry B.
                                    </span>
                                </span>

                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#F2F3F3]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-zinc-600 "
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M228 128a12 12 0 0 1-12 12H140v76a12 12 0 0 1-24 0v-76H40a12 12 0 0 1 0-24h76V40a12 12 0 0 1 24 0v76h76a12 12 0 0 1 12 12Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Alex Marshall</span>
                                <span className='text-sm font-extrathin'>revised perks for</span>
                                <span className="flex items-center gap-1.5 rounded-2xl border border-black/5 px-1 ">
                                    <span className="h-6 w-6 overflow-hidden rounded-full">
                                        <img
                                            className="h-full w-full object-cover"
                                            src="/featuresbigimg2.avif"
                                            alt="Henry B."
                                        />
                                    </span>
                                    <span className="text-xs font-medium">
                                        Sophia R.
                                    </span>
                                </span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#E5FF98]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-zinc-900 "
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M232 164H70.38c2.2-4.42 4.41-8.94 6.59-13.52l.79-1.66c13.52-1.65 28.69-11.3 45.38-28.87 5.31 12 14 24.73 27.59 27.29 5.26 1 13.51.79 22.93-5.82a57.86 57.86 0 0 0 9-7.91C190.9 141.2 205.68 148 232 148a12 12 0 0 0 0-24c-31 0-35.42-10.49-36-12.38.49-5.37-2.75-9.76-7.88-11.63s-11.17.78-14.22 5.46c-10 15.32-16.62 18.62-18.75 18.21-4.88-.91-12.39-15.54-15.44-30.09a12 12 0 0 0-21.13-5c-10.3 12.92-19.16 21.79-26.47 27.56 21.19-52.94 17-72.22 11.37-82.25C98.48 24.91 89.41 20 78 20 59.92 20 45.36 36.55 39 64.26c-3.45 15.1-4 31.81-1.46 45.85 2.65 14.71 8.36 25.7 16.68 32.23C50.69 149.78 47 157.06 43.47 164H24a12 12 0 0 0 0 24h6.7c-9.7 17.67-16.85 29.6-17 29.81a12 12 0 1 0 20.56 12.38C34.91 229.15 45.23 212 58 188H232a12 12 0 0 0 0-24ZM62.43 69.6C65.77 55 72.45 44 78 44c3.71 0 4.29 1 4.64 1.64 1.43 2.53 6.55 17.07-17.44 72.78a44.64 44.64 0 0 1-4-12.56c-1.97-10.97-1.52-24.19 1.23-36.26Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className="flex items-center gap-1.5 rounded-2xl border border-black/5 px-1 ">
                                    <span className="h-6 w-6 overflow-hidden rounded-full">
                                        <img
                                            className="h-full w-full object-cover"
                                            src="/featuresbigimg2.avif"
                                            alt="Henry B."
                                        />
                                    </span>
                                    <span className="text-xs font-medium">
                                        Sophia R.
                                    </span>
                                </span>
                                <span className='text-sm font-extrathin'>signed a contract!</span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-black">
                                <svg
                                    viewBox="0 0 11 11"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-white"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M7.949 5.5c1.352 0 2.448 1.098 2.448 2.451 0 1.354-1.096 2.452-2.448 2.452H3.051C1.699 10.403.603 9.305.603 7.951c0-1.353 1.096-2.451 2.448-2.451-1.352 0-2.448-1.098-2.448-2.451C.603 1.695 1.699.597 3.051.597h4.898c1.352 0 2.448 1.098 2.448 2.452 0 1.353-1.096 2.451-2.448 2.451Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Alex Marshall</span>
                                <span className='text-sm font-extrathin'>accessed Remote</span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#FFF0F0]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-red-500"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M228 128a12 12 0 0 1-12 12H40a12 12 0 0 1 0-24h176a12 12 0 0 1 12 12Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Nadia Thompson</span>
                                <span className='text-sm font-extrathin'>removed</span>
                                <span className="flex items-center gap-1.5 rounded-2xl border border-black/5 px-1 ">
                                    <span className="h-6 w-6 overflow-hidden rounded-full">
                                        <img
                                            className="h-full w-full object-cover"
                                            src="/featuresbigimg3.avif"
                                            alt="Henry B."
                                        />
                                    </span>
                                    <span className="text-xs font-medium">
                                        Sophia R.
                                    </span>
                                </span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#F2F3F3]">
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-zinc-600 "
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M228 160a12 12 0 0 1-12 12H40a12 12 0 0 1 0-24h176a12 12 0 0 1 12 12ZM40 108h176a12 12 0 0 0 0-24H40a12 12 0 0 0 0 24Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Nadia Thompson</span>
                                <span className='text-sm font-extrathin'>paused</span>
                                <span className="flex items-center gap-1.5 rounded-2xl border border-black/5 px-1 ">
                                    <span className="h-6 w-6 overflow-hidden rounded-full">
                                        <img
                                            className="h-full w-full object-cover"
                                            src="/featuresbigimg3.avif"
                                            alt="Henry B."
                                        />
                                    </span>
                                    <span className="text-xs font-medium">
                                        Sophia R.
                                    </span>
                                </span>
                            </h1>
                        </div>
                        <div className='flex flex-row justify-start items-center gap-2'>
                            <span className="flex items-center justify-center h-6 w-6 rounded-full bg-black">
                                <svg
                                    viewBox="0 0 11 11"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-white"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M7.949 5.5c1.352 0 2.448 1.098 2.448 2.451 0 1.354-1.096 2.452-2.448 2.452H3.051C1.699 10.403.603 9.305.603 7.951c0-1.353 1.096-2.451 2.448-2.451-1.352 0-2.448-1.098-2.448-2.451C.603 1.695 1.699.597 3.051.597h4.898c1.352 0 2.448 1.098 2.448 2.452 0 1.353-1.096 2.451-2.448 2.451Z" />
                                </svg>

                            </span>
                            <h1 className='flex flex-row items-center gap-1 '>
                                <span className='text-sm font-medium'>Nadia Thompson</span>
                                <span className='text-sm font-extrathin'>accessed Remote</span>
                            </h1>
                        </div>
                    </div>
                </div>

                <div className=' order-1 lg:order-2 w-full h-full flex flex-col justify-between items-start p-4'>
                    <div className='flex flex-col gap-4 w-[300px]'>
                        <span className="text-xs font-semibold tracking-wide text-zinc-800 uppercase">real-time updates</span>
                        <h2 className="text-4xl font-medium tracking-tight">Empowering your talent pipeline</h2>
                    </div>
                    <div className='grid grid-cols-2 grid-rows-2 gap-2'>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    d="M240 132c0 19.88-35.82 36-80 36-19.6 0-37.56-3.17-51.47-8.44h0C146.76 156.85 176 142 176 124V96.72h0C212.52 100.06 240 114.58 240 132ZM176 84c0-19.88-35.82-36-80-36S16 64.12 16 84s35.82 36 80 36 80-16.12 80-36Z"
                                    opacity="0.2"
                                />
                                <path d="M184 89.57V84c0-25.08-37.83-44-88-44S8 58.92 8 84v40c0 20.89 26.25 37.49 64 42.46V172c0 25.08 37.83 44 88 44s88-18.92 88-44V132c0-20.7-25.42-37.32-64-42.43ZM232 132c0 13.22-30.79 28-72 28-3.73 0-7.43-.13-11.08-.37C170.49 151.77 184 139 184 124V105.74C213.87 110.19 232 122.27 232 132ZM72 150.25V126.46A183.74 183.74 0 0 0 96 128a183.74 183.74 0 0 0 24-1.54v23.79A163 163 0 0 1 96 152a163 163 0 0 1-24-1.75Zm96-40.32V124c0 8.39-12.41 17.4-32 22.87V123.5C148.91 120.37 159.84 115.71 168 109.93ZM96 56c41.21 0 72 14.78 72 28s-30.79 28-72 28S24 97.22 24 84 54.79 56 96 56ZM24 124V109.93c8.16 5.78 19.09 10.44 32 13.57v23.37C36.41 141.4 24 132.39 24 124Zm64 48v-4.17c2.63.1 5.29.17 8 .17 3.88 0 7.67-.13 11.39-.35A121.92 121.92 0 0 0 120 171.41v23.46C100.41 189.4 88 180.39 88 172Zm48 26.25V174.4a179.48 179.48 0 0 0 24 1.6 183.74 183.74 0 0 0 24-1.54v23.79a165.45 165.45 0 0 1-48 0Zm64-3.38V171.5c12.91-3.13 23.84-7.79 32-13.57V172c0 8.39-12.41 17.4-32 22.87Z" />
                            </svg>
                            <h2 className="text-md font-medium">Payroll efficiency</h2>
                            <p className="text-sm text-gray-600">Automate and manage payroll processing with real-time updates.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path
                                    d="M224 128a95.76 95.76 0 0 1-31.8 71.37A72 72 0 0 0 128 160a40 40 0 1 0-40-40 40 40 0 0 0 40 40 72 72 0 0 0-64.2 39.37A96 96 0 1 1 224 128Z"
                                    opacity="0.2"
                                />
                                {/* Main layer */}
                                <path d="M253.66 133.66l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L216 132.69V128A88 88 0 0 0 56.49 76.67a8 8 0 1 1-13-9.34A104 104 0 0 1 232 128v4.69l10.34-10.35a8 8 0 0 1 11.32 11.32Zm-41.18 55A104 104 0 0 1 24 128v-4.69l-10.34 10.35a8 8 0 0 1-11.32-11.32l24-24a8 8 0 0 1 11.32 0l24 24a8 8 0 0 1-11.32 11.32L40 123.31V128a87.62 87.62 0 0 0 22.24 58.41 79.66 79.66 0 0 1 36.06-28.75 48 48 0 1 1 59.4 0 79.59 79.59 0 0 1 36.08 28.78 89.68 89.68 0 0 0 5.71-7.11 8 8 0 0 1 13 9.34ZM128 152a32 32 0 1 0-32-32 32 32 0 0 0 32 32Zm0 64a88.2 88.2 0 0 0 53.92-18.49 64 64 0 0 0-107.84 0A87.57 87.57 0 0 0 128 216Z" />
                            </svg>

                            <h2 className="text-md font-medium">Talent management</h2>
                            <p className="text-sm text-gray-600">Add, remove, or adjust team members’ roles and perks.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path d="M208 88H152V32Z" opacity="0.2" />
                                {/* Main layer */}
                                <path d="M213.66 82.34l-56-56A8 8 0 0 0 152 24H56A16 16 0 0 0 40 40v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66ZM160 51.31 188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48v120Zm-32-80a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8Zm0 32a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8Z" />
                            </svg>

                            <h2 className="text-md font-medium">Contract oversight</h2>
                            <p className="text-sm text-gray-600">Track and oversee contract signings and revisions with ease.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900 "
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path
                                    d="M224 64v144H32V48h176a16 16 0 0 1 16 16Z"
                                    opacity="0.2"
                                />
                                {/* Main layer */}
                                <path d="M232 208a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V48a8 8 0 0 1 16 0v108.69l50.34-50.35a8 8 0 0 1 11.32 0L128 132.69 180.69 80H160a8 8 0 0 1 0-16h40a8 8 0 0 1 8 8v40a8 8 0 0 1-16 0V91.31l-58.34 58.35a8 8 0 0 1-11.32 0L96 123.31l-56 56V200h184a8 8 0 0 1 8 8Z" />
                            </svg>

                            <h2 className="text-md font-medium">Data-driven decisions</h2>
                            <p className="text-sm text-gray-600">Monitor team actions to optimize decisions and workflows.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className='hidden lg:block absolute block inset-x-270 inset-y-0'>

                <svg
                    viewBox="0 0 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-15 w-15 text-zinc-900"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <g transform="translate(9.186 3.793)">
                        <path d="M34.804 2.805C36.011 2.332 37.269 2.003 38.553 1.827l.762-.098c.277-.023.556-.023.834 0l.584.124c.225.066.445.149.657.25.447.242.826.592 1.103 1.018.223.355.391.743.499 1.149.172.645.288 1.304.348 1.969l.236 2.036c.074.433.107.873.099 1.313-.068.448-.18.887-.335 1.313-.112.269-.355.223-.696 0-.45-.259-.837-.613-1.136-1.038-.371-1.51-.623-3.046-.755-4.596-.131-.538-.151-.61-.348-.741-.059 0-.164-.04-.309 0-.151-.011-.302-.011-.453 0-1.017.039-2.022.243-2.974.604-.634.197-1.256.429-1.865.696-.947.451-1.854.982-2.711 1.588-.657.506-1.208 1.09-1.799 1.642-.132.118-.243.249-.381.368-.162.195-.403.308-.657.308s-.495-.113-.657-.308c-.118-.092-.243-.171-.355-.27-.377-.338-.432-.91-.124-1.313.411-.671.89-1.299 1.431-1.871.594-.577 1.255-1.079 1.97-1.497 1.047-.654 2.144-1.222 3.282-1.7ZM29.631 30.256c-1.826 2.12-3.923 3.99-6.238 5.561-.826.604-1.687 1.156-2.58 1.655-3.249 1.492-6.779 2.271-10.354 2.285-.775 0-1.543 0-2.311-.053-.388 0-.768-.052-1.149-.078-.381-.027-.755-.125-1.129-.184-1.907-.325-3.762-.903-5.516-1.72-.545-.25-.426-.348.119-.434.858-.132 1.725-.203 2.593-.21.945.046 1.891 0 2.81 0l1.353-.105 1.313 0c1.779-.012 3.554-.179 5.305-.499 1.078-.202 2.122-.551 3.105-1.037.506-.224.972-.539 1.458-.795.486-.256.945-.564 1.418-.847 2.098-1.277 4.002-2.849 5.653-4.668l.775-.86.722-.9c.499-.59.926-1.24 1.372-1.877 1.344-1.955 2.496-4.035 3.441-6.211.742-1.688 1.044-3.52 1.661-5.253.118-.381.203-.768.348-1.149.066-.177.131-.335.197-.479.065-.145.171-.256.249-.368.14-.192.304-.366.486-.519.311-.246.694-.382 1.09-.387.187-.025.376-.038.565-.039.571.032.88.794.971 2.028.031.439.007.881-.072 1.314-.052.433-.111.873-.184 1.313-.072.44-.164.873-.249 1.313-.102.433-.233.859-.394 1.274-.603 1.72-1.334 3.392-2.186 5.003-1.294 2.46-2.834 4.783-4.596 6.933Z" />
                        <path d="M32.329 2.976c.856-.624 1.748-1.197 2.672-1.714.501-.276 1.016-.526 1.543-.748.138-.059.296-.105.44-.158.159-.06.321-.111.486-.151.414-.123.842-.192 1.274-.203.527-.015 1.054.06 1.556.223.312.14.605.319.873.532.266.227.504.485.709.768.148.21.282.429.401.657.094.161.18.328.256.499.157.334.289.656.407.984.243.657.44 1.314.617 1.911.335 1.274.657 2.521.847 3.788.171 1.123.414 2.226.657 3.329.166.704.248 1.424.242 2.147-.014.744-.098 1.485-.249 2.213-.105.466-.328.4-.709.059-.561-.484-1.051-1.043-1.458-1.661l-.256-.486a1.67 1.67 0 0 1-.216-.492l-.283-1.005-.558-2.009c-.177-.657-.387-1.313-.512-2.016l-.355-2.075c-.137-.816-.387-1.609-.741-2.357-.158-.346-.338-.681-.539-1.004-.105-.177-.105-.171-.157-.25a2.62 2.62 0 0 0-.145-.17c-.029-.034-.065-.061-.105-.079-.142-.072-.303-.095-.459-.066h-.119c-.072 0-.157.053-.243.079-.174.055-.345.121-.512.197-.755.352-1.48.768-2.166 1.241-.965.654-1.892 1.362-2.778 2.121-1.391 1.143-2.707 2.375-3.939 3.69-.946 1.024-1.661 2.219-2.502 3.282-.183.243-.341.493-.545.723-.748.847-1.162.965-1.969.617-.177-.079-.368-.145-.532-.237-.552-.321-.657-1.024-.309-1.838.276-.597.572-1.188.893-1.766.333-.571.706-1.118 1.116-1.635.815-1.065 1.704-2.072 2.66-3.014 1.444-1.44 2.979-2.786 4.596-4.031ZM17.852 52.993c.098.171-.072.374-.322.585-.121.075-.265.106-.407.085-.118-.085-.243-.164-.348-.256-.105-.092-.735-1.005-1.018-1.313-.182-.324-.319-.67-.407-1.031-.203-.716-.394-1.451-.551-2.18a.72.72 0 0 1 0-.499c.089-.552.089-1.115 0-1.668 0-.091 0-.19-.112-.269-.2-.584-.28-1.202-.236-1.818.164-.473.256-.946.374-1.419 0-.065 0-.131.092-.197.172-.079.277-.257.263-.446.035-.212.095-.419.177-.617.095-.115.2-.22.315-.315.145-.072.31-.089.466-.046.112.078.269 0 .401 0h.151c.397.367.748.781 1.044 1.234 0 0 .085.447.164.9.079.453.171.925.203 1.024.033.098 0 .203-.059.302-.059.098.269 1.385.269 1.431 0 .282.106.545-.118.827-.028.052-.028.113 0 .165.019.47-.012.941-.092 1.405-.005.236.006.473.033.709 0 .039-.033.085-.039.131-.026.051-.039.107-.039.164.006.564.061 1.127.165 1.681 0 .125-.224.814-.184.965.039.151-.237.401-.184.466ZM30.386 46.822c.105.17-.066.374-.322.584-.121.077-.266.107-.407.085-.112-.085-.236-.164-.341-.256-.106-.092-.736-1.004-1.018-1.313-.187-.322-.326-.669-.414-1.031-.197-.715-.394-1.451-.545-2.18a.72.72 0 0 1 0-.499c.086-.554.086-1.119 0-1.674 0-.085 0-.184-.111-.262-.185-.581-.25-1.193-.191-1.799.164-.473.256-.946.374-1.419 0-.065 0-.131.092-.203.169-.08.273-.254.263-.44.035-.212.095-.419.177-.617.093-.116.199-.222.315-.315.143-.078.311-.095.466-.046.111.078.269 0 .401 0h.145c.396.372.747.791 1.043 1.247 0 0 .079.447.165.9.085.453.17.925.203 1.024.033.098 0 .203-.059.302-.059.098.269 1.385.269 1.431 0 .283.099.545-.124.828-.026.051-.026.112 0 .164.018.47-.013.941-.092 1.405-.014.234-.014.468 0 .702 0 .046 0 .092-.04.138a.43.43 0 0 0-.032.164c.007.564.059 1.126.158 1.681 0 .125-.217.814-.184.965.033.151-.236.374-.191.434ZM39.912 34.478c.106.171-.072.374-.321.584-.121.077-.266.107-.407.085-.112-.086-.237-.164-.348-.256-.112-.092-.736-.998-1.018-1.313-.177-.331-.307-.685-.387-1.051-.197-.716-.394-1.444-.545-2.18a.72.72 0 0 1 0-.499c.085-.552.085-1.115 0-1.667 0-.092 0-.191-.105-.27-.185-.58-.252-1.192-.197-1.799.17-.472.256-.938.38-1.411 0-.072 0-.138.086-.204.173-.078.281-.256.269-.446.033-.212.09-.419.17-.617.079-.112.169-.215.269-.309.141-.074.306-.091.46-.046.118.079.269 0 .407 0h.144c.397.373.747.792 1.044 1.248l.164.899c.085.46.171.926.203 1.024.013.106-.01.212-.066.302 0 .053.276 1.386.276 1.432 0 .282.098.545-.125.827-.046.059 0 .112 0 .171.015.457-.02.915-.105 1.365-.013.236-.013.473 0 .709a.5.5 0 0 1-.039.132c-.01.054-.01.11 0 .164.003.564.055 1.126.157 1.681 0 .124-.223.814-.184.965.04.151-.229.413-.184.479Z" />
                    </g>
                </svg>
            </div>





            <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 items-center '>
                <div className="w-full h-full flex flex-col justify-between items-start p-4">
                    <div className='flex flex-col gap-4 w-[300px]'>
                        <span className="text-xs font-semibold tracking-wide text-zinc-800 uppercase">real-time updates</span>
                        <h2 className="text-4xl font-medium tracking-tight">Empowering your talent pipeline</h2>
                    </div>
                    <div className='grid grid-cols-2 grid-rows-2 gap-2'>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    d="M240 132c0 19.88-35.82 36-80 36-19.6 0-37.56-3.17-51.47-8.44h0C146.76 156.85 176 142 176 124V96.72h0C212.52 100.06 240 114.58 240 132ZM176 84c0-19.88-35.82-36-80-36S16 64.12 16 84s35.82 36 80 36 80-16.12 80-36Z"
                                    opacity="0.2"
                                />
                                <path d="M184 89.57V84c0-25.08-37.83-44-88-44S8 58.92 8 84v40c0 20.89 26.25 37.49 64 42.46V172c0 25.08 37.83 44 88 44s88-18.92 88-44V132c0-20.7-25.42-37.32-64-42.43ZM232 132c0 13.22-30.79 28-72 28-3.73 0-7.43-.13-11.08-.37C170.49 151.77 184 139 184 124V105.74C213.87 110.19 232 122.27 232 132ZM72 150.25V126.46A183.74 183.74 0 0 0 96 128a183.74 183.74 0 0 0 24-1.54v23.79A163 163 0 0 1 96 152a163 163 0 0 1-24-1.75Zm96-40.32V124c0 8.39-12.41 17.4-32 22.87V123.5C148.91 120.37 159.84 115.71 168 109.93ZM96 56c41.21 0 72 14.78 72 28s-30.79 28-72 28S24 97.22 24 84 54.79 56 96 56ZM24 124V109.93c8.16 5.78 19.09 10.44 32 13.57v23.37C36.41 141.4 24 132.39 24 124Zm64 48v-4.17c2.63.1 5.29.17 8 .17 3.88 0 7.67-.13 11.39-.35A121.92 121.92 0 0 0 120 171.41v23.46C100.41 189.4 88 180.39 88 172Zm48 26.25V174.4a179.48 179.48 0 0 0 24 1.6 183.74 183.74 0 0 0 24-1.54v23.79a165.45 165.45 0 0 1-48 0Zm64-3.38V171.5c12.91-3.13 23.84-7.79 32-13.57V172c0 8.39-12.41 17.4-32 22.87Z" />
                            </svg>
                            <h2 className="text-md font-medium">Payroll efficiency</h2>
                            <p className="text-sm text-gray-600">Automate and manage payroll processing with real-time updates.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path
                                    d="M224 128a95.76 95.76 0 0 1-31.8 71.37A72 72 0 0 0 128 160a40 40 0 1 0-40-40 40 40 0 0 0 40 40 72 72 0 0 0-64.2 39.37A96 96 0 1 1 224 128Z"
                                    opacity="0.2"
                                />
                                {/* Main layer */}
                                <path d="M253.66 133.66l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L216 132.69V128A88 88 0 0 0 56.49 76.67a8 8 0 1 1-13-9.34A104 104 0 0 1 232 128v4.69l10.34-10.35a8 8 0 0 1 11.32 11.32Zm-41.18 55A104 104 0 0 1 24 128v-4.69l-10.34 10.35a8 8 0 0 1-11.32-11.32l24-24a8 8 0 0 1 11.32 0l24 24a8 8 0 0 1-11.32 11.32L40 123.31V128a87.62 87.62 0 0 0 22.24 58.41 79.66 79.66 0 0 1 36.06-28.75 48 48 0 1 1 59.4 0 79.59 79.59 0 0 1 36.08 28.78 89.68 89.68 0 0 0 5.71-7.11 8 8 0 0 1 13 9.34ZM128 152a32 32 0 1 0-32-32 32 32 0 0 0 32 32Zm0 64a88.2 88.2 0 0 0 53.92-18.49 64 64 0 0 0-107.84 0A87.57 87.57 0 0 0 128 216Z" />
                            </svg>

                            <h2 className="text-md font-medium">Talent management</h2>
                            <p className="text-sm text-gray-600">Add, remove, or adjust team members’ roles and perks.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path d="M208 88H152V32Z" opacity="0.2" />
                                {/* Main layer */}
                                <path d="M213.66 82.34l-56-56A8 8 0 0 0 152 24H56A16 16 0 0 0 40 40v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66ZM160 51.31 188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48v120Zm-32-80a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8Zm0 32a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8Z" />
                            </svg>

                            <h2 className="text-md font-medium">Contract oversight</h2>
                            <p className="text-sm text-gray-600">Track and oversee contract signings and revisions with ease.</p>
                        </div>
                        <div className='w-full h-full flex flex-col justify-start items-start gap-2 p-4 '>
                            <svg
                                viewBox="0 0 256 256"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-zinc-900 "
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                {/* Duotone layer */}
                                <path
                                    d="M224 64v144H32V48h176a16 16 0 0 1 16 16Z"
                                    opacity="0.2"
                                />
                                {/* Main layer */}
                                <path d="M232 208a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V48a8 8 0 0 1 16 0v108.69l50.34-50.35a8 8 0 0 1 11.32 0L128 132.69 180.69 80H160a8 8 0 0 1 0-16h40a8 8 0 0 1 8 8v40a8 8 0 0 1-16 0V91.31l-58.34 58.35a8 8 0 0 1-11.32 0L96 123.31l-56 56V200h184a8 8 0 0 1 8 8Z" />
                            </svg>

                            <h2 className="text-md font-medium">Data-driven decisions</h2>
                            <p className="text-sm text-gray-600">Monitor team actions to optimize decisions and workflows.</p>
                        </div>
                    </div>
                </div>
                <div className='bg-dots-blue w-full h-full rounded-xl flex flex-col gap-2 items-center justify-start p-14'>
                    <div className='flex flex-row p-4 rounded-xl bg-white justify-between w-full'>
                        <div className='flex flex-row items-center justify-center gap-2'>
                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-[#E5FF98]">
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
                            <h2 className="text-lg font-medium">Software Developer</h2>
                            <span className='text-sm text-gray-600 ml-2'>6</span>
                        </div>
                        <div className='flex items-center justify-center '>
                            <span>
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-zinc-900"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M184.49 136.49l-80 80a12 12 0 0 1-17-17L159 128 87.51 56.49a12 12 0 1 1 17-17l80 80a12 12 0 0 1 0 17Z" />
                                </svg>

                            </span>
                        </div>
                    </div>
                    <div className='flex flex-row p-4 rounded-xl bg-white justify-between w-full'>
                        <div className='flex flex-row items-center justify-center gap-2'>
                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-[#E5FF98]">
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
                            <h2 className="text-lg font-medium">Lead Software Developer</h2>
                            <span className='text-sm text-gray-600 ml-2'>8</span>
                        </div>
                        <div className='flex items-center justify-center '>
                            <span>
                                <svg
                                    viewBox="0 0 256 256"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-zinc-900"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M184.49 136.49l-80 80a12 12 0 0 1-17-17L159 128 87.51 56.49a12 12 0 1 1 17-17l80 80a12 12 0 0 1 0 17Z" />
                                </svg>

                            </span>
                        </div>
                    </div>
                    <div className='flex flex-col p-4  rounded-xl bg-white justify-center items-start gap-4 w-full'>
                        <div className='flex flex-row justify-between w-full'>

                            <div className='flex flex-row items-center justify-center gap-2'>
                                <span className="flex items-center justify-center h-8 w-8 rounded-full bg-[#E5FF98]">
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
                                <h2 className="text-lg font-medium">Product Owner</h2>
                                <span className='text-sm text-gray-600 ml-2'>5</span>
                            </div>
                            <div className='flex items-center justify-center '>
                                <span>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6 text-zinc-900 "
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M216.49 104.49l-80 80a12 12 0 0 1-17 0l-80-80a12 12 0 0 1 17-17L128 159l71.51-71.52a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>
                        </div>
                        <div className='flex flex-col w-full mt-4'>
                            <div className='flex flex-row justify-between w-full'>
                                <h2 className="text-sm font-normal">Office Introduction</h2>
                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-[#E5E6E6]'>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>
                            <hr className="border-0 h-0.5 bg-black/10 mt-2 mb-2" />
                            <div className='flex flex-row justify-between w-full'>
                                <h2 className="text-sm font-normal">Introduction to Company Culture</h2>
                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-[#E5E6E6]'>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>
                            <hr className="border-0 h-0.5 bg-black/10 mt-2 mb-2" />
                            <div className='flex flex-row justify-between w-full'>
                                <h2 className="text-sm font-normal">Product Walkthrough Session</h2>
                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-[#E5E6E6]'>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>
                            <hr className="border-0 h-0.5 bg-black/10 mt-2 mb-2" />
                            <div className='flex flex-row justify-between w-full'>
                                <span className='flex flex-row items-center gap-2'>
                                    <h2 className="text-sm font-normal">Skill Development Courses</h2>
                                    <span className='bg-white px-1 border border-gray-300 rounded-sm text-xs'>Optional</span>
                                </span>
                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-white border border-gray-300'>


                                </span>
                            </div>
                            <hr className="border-0 h-0.5 bg-black/10 mt-2 mb-2" />
                            <div className='flex flex-row justify-between w-full'>
                                <span className='flex flex-row items-center gap-2'>
                                    <h2 className="text-sm font-normal">Mentorship Program</h2>
                                    <span className='bg-white px-1 border border-gray-300 rounded-sm text-xs'>Optional</span>
                                </span>
                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-black'>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>
                            <hr className="border-0 h-0.5 bg-black/10 mt-2 mb-2" />
                            <div className='flex flex-row justify-between w-full'>
                                <span className='flex flex-row items-center gap-2'>
                                    <h2 className="text-sm font-normal">Language Courses</h2>
                                    <span className='bg-white px-1 border border-gray-300 rounded-sm text-xs'>Optional</span>
                                </span>

                                <span className='flex items-center justify-center h-6 w-6 rounded-full bg-black'>
                                    <svg
                                        viewBox="0 0 256 256"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z" />
                                    </svg>

                                </span>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Featuresbig