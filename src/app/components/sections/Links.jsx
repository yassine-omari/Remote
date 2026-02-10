import React from 'react'
import Link from 'next/link'

const Links = () => {
    return (
        <section className="w-full flex flex-col justify-center  relative mx-auto max-w-[1200px] px-6">
            <div className='flex flex-col items-center gap-4' >

                <h1 className="mx-auto text-center text-5xl font-medium tracking-tight leading-[1.05]">
                    <span className="inline-block mr-2">A plan for</span>
                    <span className="relative inline-block">

                        <span className="relative z-10">anyone</span>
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
                    </span>
                    <span className="block mt-1" >
                        <span>anytime.</span>
                    </span>
                </h1>
                <p className="text-md text-gray-600 w-full max-w-sm text-center mt-2">We help your business grow.</p>

            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 items-stretch'>
                <Link
                    href="/pricing"
                    className="
        group relative block h-[360px] w-full overflow-hidden rounded-2xl
        border border-black/10 bg-white
        transition duration-300
        hover:bg-black/50 hover:border-black/20
      "
                >
                    {/* GIF background (shows slightly on hover) */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-20
        "
                        style={{
                            backgroundImage: "url('/bg.gif')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}
                        aria-hidden="true"
                    />

                    {/* Optional: extra dark overlay to control readability */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-60
          bg-black
        "
                        aria-hidden="true"
                    />

                    {/* Content */}
                    <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                        <div className='flex flex-row items-center justify-between w-full'>


                            <h4 className="text-4xl font-medium tracking-tight text-black transition group-hover:text-white">
                                Startups
                            </h4>
                            <div
                                className="
                            mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full
                            border border-black/10 bg-white transition
                            group-hover:bg-[#E5FF98] group-hover:border-white/15
                            "
                            >
                                <svg viewBox="0 0 256 256" className="h-5 w-5 fill-black transition group-hover:fill-black">
                                    <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                                </svg>
                            </div>
                        </div>
                        <div className="text-sm leading-relaxed text-black/70 transition group-hover:text-white/70 group-hover:w-[300px]">


                            <p className="mt-2 text-sm leading-relaxed text-black/70 transition group-hover:text-white/70">
                                Learn about the Remote platform and services
                            </p>
                        </div>
                    </div>
                </Link>
                <Link
                    href="/pricing"
                    className="
        group relative block h-[360px] w-full overflow-hidden rounded-2xl
        border border-black/10 bg-white
        transition duration-300
        hover:bg-black/50 hover:border-black/20
      "
                >
                    {/* GIF background (shows slightly on hover) */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-20
        "
                        style={{
                            backgroundImage: "url('/bg.gif')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}
                        aria-hidden="true"
                    />

                    {/* Optional: extra dark overlay to control readability */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-60
          bg-black
        "
                        aria-hidden="true"
                    />

                    {/* Content */}
                    <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                        <div className='flex flex-row items-center justify-between w-full'>


                            <h4 className="text-4xl font-medium tracking-tight text-black transition group-hover:text-white">
                                Mid-size
                            </h4>
                            <div
                                className="
                            mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full
                            border border-black/10 bg-white transition
                            group-hover:bg-[#E5FF98] group-hover:border-white/15
                            "
                            >
                                <svg viewBox="0 0 256 256" className="h-5 w-5 fill-black transition group-hover:fill-black">
                                    <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                                </svg>
                            </div>
                        </div>
                        <div className="text-sm leading-relaxed text-black/70 transition group-hover:text-white/70 group-hover:w-[300px]">


                            <p className="mt-2 text-sm leading-relaxed text-black/70 transition group-hover:text-white/70">
                               See our stardard pricing and get a customized quote.
                            </p>
                        </div>
                    </div>
                </Link>
                <Link
                    href="/pricing"
                    className="
        group relative block h-[360px] w-full overflow-hidden rounded-2xl
        border border-black/10 bg-white
        transition duration-300
        hover:bg-black/50 hover:border-black/20
      "
                >
                    {/* GIF background (shows slightly on hover) */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-20
        "
                        style={{
                            backgroundImage: "url('/bg.gif')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}
                        aria-hidden="true"
                    />

                    {/* Optional: extra dark overlay to control readability */}
                    <div
                        className="
          absolute inset-0
          opacity-0 transition duration-300
          group-hover:opacity-60
          bg-black
        "
                        aria-hidden="true"
                    />

                    {/* Content */}
                    <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                        <div className='flex flex-row items-center justify-between w-full'>


                            <h4 className="text-4xl font-medium tracking-tight text-black transition group-hover:text-white">
                                Enterprise
                            </h4>
                            <div
                                className="
                            mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full
                            border border-black/10 bg-white transition
                            group-hover:bg-[#E5FF98] group-hover:border-white/15
                            "
                            >
                                <svg viewBox="0 0 256 256" className="h-5 w-5 fill-black transition group-hover:fill-black">
                                    <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                                </svg>
                            </div>
                        </div>
                        <div className="text-sm leading-relaxed text-black/70 transition group-hover:text-white/70 group-hover:w-[300px]">


                            <p className="mt-2 text-sm leading-relaxed text-black/70 transition group-hover:text-white/70">
                                See our stardard pricing and get a customized quote.
                            </p>
                        </div>
                    </div>
                </Link>

            </div>



        </section>
    )
}

export default Links