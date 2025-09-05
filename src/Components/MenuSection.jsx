// src/components/MenuSection.jsx
import React from "react";
import promotion from "../assets/promotion.png";
import everday from "../assets/everday.png";
import burger1 from "../assets/burger1.png";
import signaturesbox from "../assets/signaturesbox.png";
import sharing from "../assets/sharing.png";
import mighty from "../assets/Mighty zinger.png";

import krunch from "../assets/krunch.png";
import combo from "../assets/combo.png";
import chips from "../assets/chips.png";
import wings from "../assets/wings.png";

const exploreMenu = [
  { title: "Promotion", img: promotion },
  { title: "Everyday Value", img: everday },
  { title: "Ala-Carte-&-Combos", img: burger1 },
  { title: "Signature-Boxes", img: signaturesbox },
  { title: "Sharing", img: sharing },
  { title: "Mighty", img: mighty },
];

const bestSellers = [
  { title: "Krunch Burger", price: "310", img: krunch },
  { title: "Krunch Combo", price: "590", img: combo },
  { title: "Chicken & Chips", price: "620", img: chips },
  { title: "Hot Wings Bucket", price: "670", img: wings },
];

const MenuSection = () => {
  return (
    <section className="bg-black text-white py-12 px-4 sm:px-8 lg:px-20">
      {/* Explore Menu */}
      <h2 className="text-xl sm:text-2xl font-bold mb-6">EXPLORE MENU</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
  {exploreMenu.map((item, index) => (
    <div
      key={index}
      className="flex flex-col items-center bg-neutral-900 
        p-4 h-44 sm:h-48
        hover:scale-105 transition-transform"
      style={{
        borderRadius: "9999px 9999px 50px 10000px", // custom rounded shape
      }}
    >
      <img
        src={item.img}
        alt={item.title}
        className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
      />
      <p className="mt-3 text-sm sm:text-base font-semibold text-center">
        {item.title}
      </p>
    </div>
  ))}
</div>

      {/* Best Sellers */}
      <h2 className="text-xl sm:text-2xl font-bold mt-12 mb-6">BEST SELLERS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product, index) => (
          <div
            key={index}
            className="bg-neutral-900 rounded-lg p-4 hover:scale-105 transition-transform relative"
          >
            <img
              src={product.img}
              alt={product.title}
              className="w-full h-32 sm:h-40 object-contain mb-4"
            />
            <h3 className="text-base sm:text-lg font-semibold text-center sm:text-left">
              {product.title}
            </h3>
            <span className="absolute top-4 right-4 bg-red-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold">
              Rs. {product.price}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
