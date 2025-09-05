// src/components/FeaturesSection.jsx
import React from "react";
import pickupBanner from "../assets/Pickup.png";
import favoriteBanner from "../assets/favoriteorder.png";
import appBanner from "../assets/Download.jpg";
import exploreBanner from "../assets/explore.png";

export default function FeaturesSection() {
  return (
    <div className="bg-black px-6 lg:px-20 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Box 1 */}
        <div className="bg-black p-4 rounded-2xl">
          <img
            src={pickupBanner}
            alt="Pick-up From Store"
            className="w-full rounded-2xl"
          />
        </div>

        {/* Box 2 */}
        <div className="bg-black p-4 rounded-2xl">
          <img
            src={favoriteBanner}
            alt="Favorite Orders"
            className="w-full rounded-2xl"
          />
        </div>

        {/* Box 3 */}
        <div className="bg-black p-4 rounded-2xl">
          <img
            src={appBanner}
            alt="Download App"
            className="w-full rounded-2xl"
          />
        </div>

       {/* Right: Explore Menu */}
<div className="bg-neutral-900 p-6 rounded-2xl text-center flex flex-col items-center h-88">
  {/* Image inside box */}
  <img
    src={exploreBanner}
    alt="Explore Menu"
    className="w-40 h-90 object-contain mb-4"
  />

  {/* Text below image */}
  <p className="text-white text-base font-medium mb-4">
    Adding 11 herbs and spices, Explore our menu and add items to your cart.
  </p>

  {/* Button */}
 <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm mt-6 ">
    EXPLORE MENU 
  </button>
</div>
        </div>
      </div>
   
  );
}
