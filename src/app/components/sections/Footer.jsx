import React from 'react'
import Link from 'next/link'

const Footer = () => {
    return (
        <section className='relative w-full mx-auto '>
            <div className='bg-[#F7F8F8] w-full h-full flex flex-col items-center justify-start'>
                <div className='max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  mt-12 justify-between px-6 mb-[280px]'>
                    <div className='flex flex-col gap-6'>
                        <h1 className='text-sm font-medium uppercase'>
                            product
                        </h1>
                        <div className='flex flex-col gap-4 '>
                            <h1 className='text-md font-light'> Homepage </h1>
                            <h1 className='text-md font-light '>
                                <span>

                                    Homepage 2
                                </span>
                                <span className="bg-[#E5FF98] text-xs font-medium px-2 py-0.5 rounded-full ml-2">
                                    New
                                </span>
                            </h1>
                            <h1 className='text-md font-light'> Solutions </h1>
                            <h1 className='text-md font-light'> Feature </h1>
                            <h1 className='text-md font-light'> Pricing </h1>
                            <h1 className='text-md font-light'> Newsletter </h1>
                        </div>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <h1 className='text-sm font-medium uppercase'>
                            company
                        </h1>
                        <div className='flex flex-col gap-4'>
                            <h1 className='text-md font-light'> About </h1>
                            <h1 className='text-md font-light '>
                                <span>

                                    Careers
                                </span>
                                <span className="bg-[#E5FF98] text-xs font-medium px-2 py-0.5 rounded-full ml-2">
                                    We're hiring!
                                </span>
                            </h1>
                            <h1 className='text-md font-light'> Contact us </h1>
                            <h1 className='text-md font-light'> Privacy </h1>
                            <h1 className='text-md font-light'> Log in </h1>
                        </div>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <h1 className='text-sm font-medium uppercase'>
                            resources
                        </h1>
                        <div className='flex flex-col gap-4'>
                            <h1 className='text-md font-light'> Start here </h1>
                            <h1 className='text-md font-light'> Tutorials </h1>
                            <h1 className='text-md font-light'> Blog </h1>
                            <h1 className='text-md font-light'> Article </h1>
                        </div>
                    </div>
                </div>
                <hr className='w-full max-w-[1200px] border-0 h-0.5 bg-black/10' />
                <div className=' flex flex-col gap-5 w-full max-w-[1200px] h-full  lg:flex-row sm:items-center  justify-between lg:items-center mt-[20px] mb-[100px]'>
                    <Link
                        href="/"
                        className="flex items-center gap-2 select-none"
                    >
                        {/* Icon */}
                        <div className="flex h-4 w-4 items-center justify-center translate-y-[1px]">
                            <img
                                src="/favicon.svg"
                                alt="Remote logo"
                                className="h-full w-full"
                            />
                        </div>

                        {/* Text */}
                        <div className="text-2xl font-normal tracking-tight text-black ">
                            Remote
                        </div>
                    </Link>
                    <div className='flex justify-center items-center max-w-[300px]'>
                        <h1 className='text-xl font-normal'>Join the 40,000+ businesses using Remote, today</h1>
                    </div>
                    <div className='flex justify-center items-center'>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="w-full max-w-2xl"
                        >
                            <label htmlFor="email" className="sr-only">
                                Email
                            </label>

                            <div
                                className="
          flex items-center gap-2 rounded-2xl border border-black/15 bg-white
          px-1 py-0.5 shadow-sm
          focus-within:border-black/30 focus-within:ring-2 focus-within:ring-black/10
        "
                            >
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="Email adress"
                                    className="
            h-12 w-full bg-transparent px-3 text-sm text-black placeholder:text-black/40
            outline-none
          "
                                    required
                                />

                                <button
                                    type="submit"
                                    className="
            h-12 shrink-0 rounded-xl bg-[#E5FF98] px-6 text-sm font-medium text-black
            transition hover:bg-black/90 active:scale-[0.98]
          "
                                >
                                    Get started
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
                <hr className='w-full max-w-[1200px] border-0 h-0.5 bg-black/10' />
                <div className='w-full max-w-[1200px] h-full flex sm:flex-col sm:gap-5 justify-between items-center mt-[10px] mb-10'>
                    <h1 className='text-sm font-normal'>© 2024 Remote by <span className='underline'>
                        <a href="https://www.motiondrops.co">Motiondrops</a>
                    </span> , a fully editable SaaS template</h1>
                    <div className='flex  flex-row  items-center justify-center gap-2'>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="
    inline-flex h-8 w-8 items-center justify-center
    rounded-md border border-black/15
    transition
    hover:border-black/30 hover:bg-black/5
  "
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="h-5 w-5 fill-black/60 transition group-hover:fill-black"
                                aria-hidden="true"
                            >
                                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                            </svg>
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="
    inline-flex h-8 w-8 items-center justify-center
    rounded-md border border-black/15
    transition
    hover:border-black/30 hover:bg-black/5
  "
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="h-5 w-5 fill-black/60 transition hover:fill-black"
                                aria-hidden="true"
                            >
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                            </svg>
                        </a>
                        <a
                            href="https://www.framer.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Framer"
                            className="
    inline-flex h-8 w-8 items-center justify-center
    rounded-md border border-black/15
    transition
    hover:border-black/30 hover:bg-black/5
  "
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 256 256"
                                className="h-5 w-5 fill-black/60 transition hover:fill-black"
                                aria-hidden="true"
                            >
                                <path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z" />
                            </svg>
                        </a>
                        <a
                            href="mailto:wearemodula@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Email"
                            className="
    inline-flex h-8 w-8 items-center justify-center
    rounded-md border border-black/15
    transition
    hover:border-black/30 hover:bg-black/5
  "
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 256 256"
                                className="h-5 w-5 fill-black/60 transition hover:fill-black"
                                aria-hidden="true"
                            >
                                <path d="M128,24a104,104,0,0,0,0,208c21.51,0,44.1-6.48,60.43-17.33a8,8,0,0,0-8.86-13.33C166,210.38,146.21,216,128,216a88,88,0,1,1,88-88c0,26.45-10.88,32-20,32s-20-5.55-20-32V88a8,8,0,0,0-16,0v4.26a48,48,0,1,0,5.93,65.1c6,12,16.35,18.64,30.07,18.64,22.54,0,36-17.94,36-48A104.11,104.11,0,0,0,128,24Zm0,136a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
                            </svg>
                        </a>


                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer