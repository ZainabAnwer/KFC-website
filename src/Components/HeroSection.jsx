import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import home1 from "../assets/home1.jpg";
import home2 from "../assets/hom2.jpeg";
import home3 from "../assets/home3.jpeg";

const images = [home1, home2, home3];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <section className="relative h-[50vh] sm:h-[70vh] lg:h-[100vh] w-full overflow-hidden">
      {/* Image Wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <div
            key={index}
            className="w-full h-[50vh] sm:h-[70vh] lg:h-[100vh] flex-shrink-0"
          >
            <img
  src={img}
  alt={`slide-${index}`}
  className="w-full h-full object-contain bg-black"
/>

          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 sm:left-5 -translate-y-1/2 
                   bg-black bg-opacity-50 text-white p-1 sm:p-2 rounded-full"
      >
        <ChevronLeft size={24} className="sm:w-8 sm:h-8" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 sm:right-5 -translate-y-1/2 
                   bg-black bg-opacity-50 text-white p-1 sm:p-2 rounded-full"
      >
        <ChevronRight size={24} className="sm:w-8 sm:h-8" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
              current === index ? "bg-red-600" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
