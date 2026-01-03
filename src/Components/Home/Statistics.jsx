import React from 'react'
import img from '../../assets/women-men.png'

const Statistics = () => {
  return (
    <main className="bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-8">
      <div className="max-w-6xl w-full flex items-center gap-20">
        {/* Left side - Illustration */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <img
              src={img}
              alt="Two characters practicing sign language together"
              className="w-[600px] h-[600px] object-contain"
            />
          </div>
        </div>

        {/* Right side - Content */}
        <div className="flex-1 space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-black leading-[1.1] tracking-tight">
              Track your
              <br />
              sign language
              <br />
              journey
            </h1>
            <p className="text-xl text-gray-600 max-w-md leading-relaxed">
              Monitor your daily practice, signs learned, and detection
              accuracy to see your improvement over time.
            </p>
          </div>

          <div>
            <button className="bg-green-100 hover:bg-green-200 text-green-800 px-8 py-4 rounded-full text-lg font-medium border-0 shadow-none transition">
              View Progress →
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Statistics
