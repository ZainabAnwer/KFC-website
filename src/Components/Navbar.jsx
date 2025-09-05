// src/components/Navbar.jsx
import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 py-4">
      <div className="flex justify-between items-center">
        {/* Left: Logo */}
        <h1 className="text-2xl font-bold text-red-600">KFC</h1>

        {/* Center: Delivery / Pickup (Desktop only) */}
        <div className="hidden md:flex gap-3">
          <button className="bg-red-600 px-4 py-1 rounded text-sm font-semibold">
            DELIVERY
          </button>
          <button className="bg-gray-800 px-4 py-1 rounded text-sm font-semibold">
            PICKUP
          </button>
        </div>

        {/* Right: Login (Desktop only) */}
        <div className="hidden md:flex">
          <button className="bg-red-600 px-4 py-1 rounded text-sm font-semibold">
            LOGIN
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-3 text-center">
          <button className="block w-full bg-red-600 px-4 py-2 rounded text-sm font-semibold">
            DELIVERY
          </button>
          <button className="block w-full bg-gray-800 px-4 py-2 rounded text-sm font-semibold">
            PICKUP
          </button>
          <button className="block w-full bg-red-600 px-4 py-2 rounded text-sm font-semibold">
            LOGIN
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
