"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import HoverSwapButton from "./HoverSwapButton";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    return (
        <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-black/10">
            <div className="mx-auto max-w-[1300px] px-6">
                <div className="flex h-18 items-center justify-between">

                    {/* Left: Logo */}
                    <div className="flex items-center ">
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
                            <div className="text-[25px] font-medium tracking-tight text-black ">
                                Remote
                            </div>
                        </Link>
                    </div>

                    {/* Center: Links (desktop only) */}
                    <nav className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
                        <ul className="flex items-center gap-8 text-sm font-medium text-foreground/80">
                            <li><Link href="/about">About</Link></li>
                            <li><Link href="/features">Features</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                        </ul>
                    </nav>


                    {/* Right: Buttons */}
                    <div className="flex items-center gap-3">
                        <HoverSwapButton className="bg-white text-black border border-black/10" label="Try for free" />
                        <HoverSwapButton className="bg-black text-white" label="Get a Demo" />


                        <button
                            onClick={() => setOpen(!open)}
                            className="xl:hidden flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
                        >
                            <span className="flex flex-col gap-1">
                                <span className="h-1 w-1 rounded-full bg-black"></span>
                                <span className="h-1 w-1 rounded-full bg-black"></span>
                                <span className="h-1 w-1 rounded-full bg-black"></span>
                            </span>
                        </button>
                    </div>
                    {open && (
                        <div className="absolute right-6 top-16 z-50 w-48 rounded-xl border border-black/10 bg-white shadow-lg xl:hidden">
                            <ul className="flex flex-col divide-y text-sm">
                                <li><Link href="/about" className="block px-4 py-3 hover:bg-black/5">About</Link></li>
                                <li><Link href="/features" className="block px-4 py-3 hover:bg-black/5">Features</Link></li>
                                <li><Link href="/pricing" className="block px-4 py-3 hover:bg-black/5">Pricing</Link></li>
                                <li><Link href="/contact" className="block px-4 py-3 hover:bg-black/5">Contact</Link></li>
                                <li><Link href="/blog" className="block px-4 py-3 hover:bg-black/5">Blog</Link></li>
                            </ul>
                        </div>
                    )}



                </div>
            </div>
        </header>
    );
};

export default Navbar;
