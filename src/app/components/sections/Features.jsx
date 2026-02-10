import React from 'react'

const Features = () => {
    return (
        <section className='relative w-full max-w-[1200px] mx-auto px-2 flex flex-col'>
            <h1 className='text-4xl md:text-5xl font-medium'>
                <span className='inline-block'> Remote is the global</span>
                <span className='block mt-2'>payroll platform leader</span>
            </h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
                <div className='flex flex-col  gap-6'>
                    <div className='w-full h-[380px] rounded-[20px] rounded-inherit corner-inherit overflow-hidden'>
                        <img loading='lazy' className='w-full h-full object-cover rounded-inherit corner-inherit ' src="/featuresimg1.avif" alt="" />
                    </div>
                    <div className='flex flex-col gap-6 p-0 w-full'>

                        <h1 className='text-3xl font-medium'>You're in control</h1>
                        <p className='text-md font-normal text-black/80' >Automate even the most complex hiring processes and signatures.</p>
                    </div>
                </div>
                <div className='flex flex-col  gap-6'>
                    <div className='w-full h-[380px] rounded-[20px] rounded-inherit corner-inherit inset-0 overflow-hidden'>
                        <img loading='lazy' className='w-full h-full object-cover rounded-inherit corner-inherit ' src="/featuresimg2.avif" alt="" />
                    </div>
                    <div className='flex flex-col gap-4 p-0 w-full'>

                        <h1 className='text-3xl font-medium'>Data that scales everyday</h1>
                        <p className='text-md font-normal text-black/80' >Get real-time, detailed data that scale everyday. Visualize, select, and hire faster than ever.</p>
                    </div>
                </div>
                <div className='flex flex-col  gap-6'>
                    <div className='w-full h-[380px] rounded-[20px] rounded-inherit corner-inherit inset-0 overflow-hidden'>
                        <img loading='lazy' className='w-full h-full object-cover rounded-inherit corner-inherit ' src="/featuresimg3.avif" alt="" />
                    </div>
                    <div className='flex flex-col gap-4 p-0 w-full'>
                        <h1 className='text-3xl font-medium'>Tailored for 150+ countries</h1>
                        <p className='text-md font-normal text-black/80' >We tailor every aspect of our platform to meet local regulations.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Features