// src/components/TopDeals.jsx
import React from "react";
import crispy from "../assets/crispy.png";
import extreme from "../assets/extreme.png";
import value from "../assets/value.png";
import Familyfestival from "../assets/Familyfestival.png";


const topDeals = [
  {
    title: "Crispy Duo Box",
    desc: "Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large Fries + 2 Regular drinks",
    price: "1350",
    img: crispy,
  },
  {
    title: "Xtreme Duo Box",
    desc: "The irresistible combo of 2 Signature Zingers + 2 pcs Hot & Crispy Chicken + 1 Large Fries + 2 Drinks",
    price: "1560",
    img: extreme,
  },
  {
    title: "Value Bucket",
    desc: "Enjoy 9 pcs of our Signature Crispy Fried Chicken, hand-breaded in-house.",
    price: "2050",
    img: value,
  },
  {
    title: "Family Festival 3",
    desc: "An ultimate meal for the fam. It includes 4 Zinger burgers + 4 pcs Hot and Crispy + 1.5 Ltr Drink",
    price: "2590",
    img: Familyfestival,
  },
];

const TopDeals = () => {
  return (
    <section className="bg-black text-white py-12 px-6 lg:px-20 " >
      <h2 className="text-2xl font-bold mb-6">TOP DEALS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topDeals.map((deal, index) => (
          <div
            key={index}
            className="bg-neutral-900 rounded-lg p-4 flex flex-col hover:scale-105 transition-transform duration-300 relative"
          >
            <img
              src={deal.img}
              alt={deal.title}
              className="w-full h-44 object-contain mb-4"
            />
            <h3 className="text-lg font-semibold">{deal.title}</h3>
            <p className="text-gray-300 text-sm mb-3">{deal.desc}</p>
            <span className="font-bold text-lg mb-3">Rs {deal.price}</span>
            <button className="bg-red-600 w-full py-2 rounded-lg font-bold hover:bg-red-700">
              + ADD TO BUCKET
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDeals;
