import React from 'react'
import bg_hero from '../../assets/hero-bg.png'

const Home = () => {
  return (
    <div className="flex pt-12 px-6 md:px-20 items-center justify-center bg-hero md:h-screen overflow-hidden">
      <div className="flex flex-col gap-6 md:flex-row items-center max-w-8xl">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl lg:text-[54px] text-center md:text-left text-black leading-tight font-extrabold">
            Bridging Communication with  Sign Language   <span className="text-[#2B788B]">Recognition</span>
          </h2>
          <h3 className="mt-6 md:mt-10 text-md lg:text-xl text-center md:text-left text-[#585858] font-medium tracking-wider leading-relaxed">
            Our project uses <span className="text-[#2B788B] font-semibold">AI and hand-tracking</span> 
            to detect and recognize sign language gestures in real-time. 
            Helping break the communication barrier between the hearing and speech-impaired 
            community and the rest of the world.
          </h3>
          <div className="mt-10 flex flex-col sm:flex-row justify-center md:justify-start">
            <button className="w-full sm:w-40 px-4 py-3 rounded font-semibold text-lg bg-[#2B788B] text-white border-2 border-[#2B788B]">
              Get Started
            </button>
            <button className="w-full mt-4 sm:mt-0 sm:ml-4 sm:w-40 px-4 py-3 rounded font-bold text-lg bg-[#C3DCE3] text-[#2B788B]">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img src={bg_hero} alt="Sign Language Recognition" />
        </div>
      </div>
    </div>
  )
}

export default Home
