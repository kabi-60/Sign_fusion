import React from "react"
import { Hand, Camera } from "lucide-react" // new icons for sign language
import img from "../assets/women.png"

export default function Feature() {
  return (
    <main className="bg-white flex items-center justify-center p-8">
      <div className="max-w-6xl w-full flex items-center gap-20">
        {/* Left side - Illustration */}
        <div className="flex justify-center">
          <div className="relative">
            <img
              src={img}
              alt="Illustration related to sign language"
              className="object-contain h-[600px] w-[600px]"
            />
          </div>
        </div>

        {/* Right side - Content */}
        <div className="flex-1 space-y-10">
          {/* Heading and description */}
          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-black leading-[1.1] tracking-tight">
              Understand Sign Language
              <br />
              in an Interactive Way
            </h1>
            <p className="text-xl text-gray-600 max-w-md leading-relaxed">
              Learn the basics of sign language and practice with our
              interactive detection tools powered by AI.
            </p>
          </div>

          {/* Feature cards */}
          <div className="flex gap-6">
            {/* Learn Signs card */}
            <div className="p-8 bg-purple-50 border border-purple-100 hover:bg-purple-100 transition-all duration-200 cursor-pointer flex-1 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                    <Hand className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="font-semibold text-gray-900 text-lg">
                    Learn Signs
                  </span>
                </div>
                <span className="text-gray-400 text-xl">→</span>
              </div>
            </div>

            {/* Detect Signs card */}
            <div className="p-8 bg-green-50 border border-green-100 hover:bg-green-100 transition-all duration-200 cursor-pointer flex-1 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                    <Camera className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="font-semibold text-gray-900 text-lg">
                    Detect Signs
                  </span>
                </div>
                <span className="text-gray-400 text-xl">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
