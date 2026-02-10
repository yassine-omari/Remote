import React from 'react'
import HoverSwapButton from '../HoverSwapButton'


const FeaturesDetail = () => {
  return (
    <section className="relative mx-auto  px-6 ">
      <div className="flex flex-col items-center justify-center gap-4">
        <svg className='w-[65px] h-[90px]' viewBox="0 0 67 37" id="svg10079772872">

          <path
            d="M 9.094 31.458 C 11.905 30.612 14.586 29.387 17.066 27.817 L 25.236 22.829 C 27.2 21.618 29.195 20.256 31.071 19.1 C 31.862 18.586 32.797 17.96 33.715 17.39 C 34.666 16.804 35.653 16.275 36.668 15.807 C 37.196 15.559 37.742 15.329 38.307 15.118 C 39.035 14.843 39.792 14.649 40.563 14.54 C 41.355 14.417 42.165 14.463 42.938 14.675 L 43.5 14.833 C 43.687 14.891 43.861 14.982 44.015 15.102 C 44.315 15.327 44.582 15.593 44.806 15.894 C 45.042 16.168 45.223 16.485 45.337 16.828 C 45.412 17.172 45.452 17.522 45.455 17.873 C 45.398 18.633 45.21 19.378 44.901 20.074 C 44.743 20.438 44.592 20.818 44.418 21.159 L 44.173 21.642 L 43.991 21.99 L 43.255 23.336 L 42.764 24.215 C 42.65 24.413 42.552 24.619 42.471 24.832 C 42.362 25.045 42.334 25.289 42.392 25.521 C 42.52 25.715 42.747 25.819 42.977 25.79 C 43.191 25.783 43.403 25.757 43.611 25.711 L 43.927 25.632 L 44.379 25.489 L 44.838 25.347 L 45.44 25.133 C 45.851 24.982 46.231 24.832 46.667 24.658 C 48.305 23.985 49.92 23.185 51.527 22.378 C 53.602 21.258 55.735 20.248 57.916 19.354 C 60.164 18.414 62.56 17.878 64.994 17.77 C 66.577 17.77 66.284 18.325 65.152 19.029 L 64.162 19.623 C 63.782 19.837 63.371 20.058 62.92 20.327 C 62.025 20.81 61.012 21.412 59.864 21.911 L 58.336 22.702 C 57.829 22.972 57.33 23.233 56.808 23.494 C 55.779 24.017 54.757 24.563 53.705 25.125 C 51.564 26.301 49.36 27.358 47.102 28.292 L 46.215 28.64 C 46.097 28.687 45.812 28.775 45.614 28.838 L 45.004 29.083 L 44.347 29.289 L 44.022 29.392 L 43.611 29.471 C 43.094 29.609 42.562 29.686 42.027 29.701 C 41.554 29.735 41.077 29.69 40.618 29.566 C 40.216 29.433 39.837 29.238 39.494 28.988 C 39.318 28.846 39.152 28.693 38.995 28.529 C 38.859 28.348 38.74 28.154 38.639 27.951 C 38.445 27.568 38.337 27.146 38.322 26.716 C 38.307 25.724 38.532 24.744 38.98 23.858 C 39.185 23.375 39.486 22.829 39.7 22.425 L 40.222 21.531 L 41.125 20.011 C 41.224 19.881 41.317 19.746 41.402 19.607 C 41.537 19.42 41.583 19.182 41.529 18.958 C 41.232 18.693 40.807 18.628 40.444 18.792 L 40.27 18.847 C 40.149 18.89 40.03 18.941 39.914 18.997 C 39.668 19.1 39.423 19.219 39.17 19.346 C 38.679 19.607 38.172 19.9 37.673 20.217 C 36.684 20.858 35.67 21.531 34.641 22.275 L 33.85 22.837 L 33.002 23.391 L 31.419 24.42 L 23.17 29.535 L 19.053 32.084 C 17.636 32.923 16.18 33.746 14.644 34.459 C 12.718 35.403 10.672 36.082 8.564 36.477 C 7.444 36.681 6.304 36.75 5.167 36.683 C 4.466 36.631 3.777 36.471 3.125 36.208 C 2.45 35.923 1.85 35.484 1.375 34.926 C 1.028 34.5 0.76 34.014 0.584 33.493 C 0.41 32.981 0.304 32.449 0.267 31.91 C 0.224 31.017 0.301 30.122 0.497 29.25 C 0.866 27.679 1.397 26.151 2.08 24.69 C 3.349 21.865 4.887 19.169 6.672 16.638 C 8.033 14.72 9.489 12.87 11.034 11.097 C 11.825 10.218 12.57 9.339 13.361 8.492 C 14.153 7.645 14.945 6.837 15.815 6.03 C 16.686 5.222 17.248 4.613 18.008 3.94 C 20.819 1.415 21.911 0.868 23.162 1.019 C 23.442 1.028 23.721 1.065 23.993 1.13 C 24.373 1.264 24.381 1.707 24.08 2.388 C 23.6 3.36 22.984 4.258 22.252 5.056 L 14.137 14.374 C 11.497 17.394 9.256 20.741 7.471 24.333 C 6.83 25.639 6.275 26.985 5.809 28.363 C 5.601 28.973 5.439 29.597 5.326 30.231 C 5.236 30.679 5.196 31.136 5.207 31.593 L 5.207 31.664 C 5.207 31.735 5.207 31.664 5.207 31.664 L 5.452 31.664 C 6.007 31.713 6.565 31.697 7.115 31.617 C 7.762 31.535 8.403 31.405 9.031 31.229 Z"
            fill="var(--token-54fbe6ca-60b1-4431-a556-3bdeb985788c, rgb(31, 34, 35))"
          />
        </svg>

        <h1 className="mx-auto text-center text-5xl font-medium tracking-tight leading-[1.05]">
          <span className="inline-block mr-2"> Make</span>
          <span className="relative inline-block">
            <span className='relative z-10'>actionable</span>
            <span
              aria-hidden="true"
              className="
    absolute
    left-0
    top-[calc(100%-41.8px)]
    w-full
    h-[57px]
    bg-[#E0FF82]
    block
    z-[1]
    pointer-events-none
    translate-x-[10%]
    -translate-y-[20%]
    rounded-none
    [mask-image:url('https://iili.io/3QvBaea.png')]
    [mask-repeat:no-repeat]
    [mask-size:100%_100%]
    [mask-position:center]
  "
            />
          </span>
          <span className="relative block mt-1">
            <h2 className="relative inline-block">
              <span className="relative z-10">decisions</span>
              <span
                aria-hidden="true"
                className="
    absolute
    left-0
    top-[60%]
    z-[1]
    block
    w-full
    h-[22.8px]
    pointer-events-none
    translate-y-[-20%]
    bg-[var(--token-50f7c55d-562d-4beb-9e4e-86ed7b4f818d,rgb(224,255,130))]
    [mask-image:url('https://iili.io/3QeNmOX.png')]
    [mask-repeat:no-repeat]
    [mask-size:100%_100%]
    [mask-position:center_center]
    [-webkit-mask-image:url('https://iili.io/3QeNmOX.png')]
    [-webkit-mask-repeat:no-repeat]
    [-webkit-mask-size:100%_100%]
    [-webkit-mask-position:center_center]
  "
              />


            </h2>
            <span className="ml-2">simpler</span>
          </span>
        </h1>
        <p className="text-md text-gray-600 w-full max-w-sm text-center mt-2">Focus on what matters - let us handle the busywork while you build better relationships.</p>

      </div>
      <div className='mt-10 w-full h-full flex flex-col gap-8 items-center justify-center'>
        <div className='w-full md:w-[340px] h-[550px] rounded-[20px] rounded-inherit corner-inherit inset-0 overflow-hidden'>
          <img loading='lazy' className='w-full h-full object-cover rounded-inherit corner-inherit ' src="/featuresbigimg2.avif" alt="" />
        </div>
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

    </section >
  )
}

export default FeaturesDetail