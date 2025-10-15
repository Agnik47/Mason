import React from 'react'
import { assets } from '../../assets/asssets'

const Hero = () => {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col-reverse lg:flex-row items-center justify-center px-6 md:px-12 lg:px-42 py-12 gap-10">
      
      {/* Left Side Content */}
      <div className="flex-1 max-w-xl flex flex-col justify-center text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#010338] leading-tight mb-4">
          1-on-1<br className="hidden lg:block" />personalization<br className="hidden lg:block" />that works
        </h1>

        <p className="text-base sm:text-lg text-gray-600 mb-6">
          Understand micro-interactions to power 1-on-1 shopping experiences.
        </p>

        {/* Feature Bullets */}
        <div className="mb-6 space-y-3">
          {[
            "25% higher store conversions",
            "12%+ AOV with personalized upsells",
            "8% lower spend on promos",
          ].map((text, index) => (
            <div key={index} className="flex items-center justify-center lg:justify-start gap-2">
              <i className="ri-check-line text-[#1DC89F] text-xl" />
              <span className="text-base text-gray-700">{text}</span>
            </div>
          ))}
        </div>

        {/* Form Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-4">
          <input
            type="email"
            placeholder="Enter your work email"
            className="px-4 py-3 w-full sm:w-[260px] rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="bg-[#22215B] text-white px-6 py-3 w-full sm:w-auto rounded-lg font-bold hover:bg-[#18144c] transition">
            Book a Demo
          </button>
        </div>

        {/* Promo Badges */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm mt-2">
          {["Setup in minutes", "Easily Customizable", "Fully Integrated"].map((text, index) => (
            <div key={index} className="flex items-center gap-2">
              <i className="ri-checkbox-circle-line text-[#F4B400]" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Right Side Image / Video */}
      <div className="flex-1 flex items-center justify-center w-full">
        <video
          src={assets.heroVdo}
          autoPlay
          loop
          muted
          className="w-full max-w-[500px] sm:max-w-[550px] rounded-xl shadow-lg"
        />
      </div>
    </div>
  )
}

export default Hero