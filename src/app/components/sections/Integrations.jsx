import React from 'react'
import HoverSwapButton from '../HoverSwapButton'

const Integrations = () => {
    return (
        <section className="relative mx-auto  max-w-[1200px] px-6 ">
            <div className="flex flex-col items-center justify-center gap-4">
                <h1 className="mx-auto text-center text-5xl font-medium tracking-tight leading-[1.05]">
                    <span className="inline-block mr-2"> Less paperwork</span>
                    <span className="block mt-1" >
                        <span> more  </span>
                        <h2 className="relative inline-block">
                            <span className="relative z-10">people work</span>
                            <span
                                aria-hidden="true"
                                className="
    absolute
    left-0
    top-[60%]
    -translate-y-[55%]
    z-[1]
    block
    w-[105%]
    h-[30.4px]
    bg-[#E0FF82]
    pointer-events-none
    [mask-repeat:no-repeat]
    [mask-size:100%_100%]
    [mask-position:center]
    [mask-image:url('https://iili.io/3muMyLF.png')]
  "
                            />

                        </h2>

                    </span>
                </h1>
                <p className="text-md text-gray-600 w-full max-w-sm text-center mt-4">We integrate seamlessly with the tools you already use. Work smarter with Remote.</p>
                <HoverSwapButton className="bg-white text-black border border-black/10 z-10" label="See all integrations →"  />
            </div>
        </section>
    )
}

export default Integrations