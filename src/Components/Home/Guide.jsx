import React from "react";
import img from "../../assets/women-2.png"; // replace with a sign-language-related illustration later

export default function Guide() {
  return (
    <main className="bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-7xl w-full flex items-center gap-20">
        {/* Left side - Sign Language Info */}
        <div className="flex-1 ml-56 space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-black leading-[1.1] tracking-tight">
              Learn & Detect
              <br />
              Sign Language
            </h1>
            <p className="text-xl text-gray-600 max-w-md leading-relaxed">
              Our platform helps you understand the basics of sign language and
              also provides real-time detection using AI-powered models.
            </p>
          </div>

          {/* Button for navigation */}
          <div>
            <div className="inline-block bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-8 py-4 rounded-full text-lg font-medium cursor-pointer transition-all duration-200">
              Get Started →
            </div>
          </div>
        </div>

        {/* Right side - Illustration */}
        <div className="flex justify-end">
          <div className="relative">
            <img
              src={img}
              alt="Illustration representing sign language learning"
              className="object-contain h-[500px] w-[500px]"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
