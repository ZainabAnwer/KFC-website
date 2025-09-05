import { Facebook, Instagram, Youtube } from "lucide-react";
import Google from "../assets/google.png";
import app from "../assets/app.png"


export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 px-8 py-10">
      {/* Links Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-8 text-sm">
        {/* Left Links */}
        <div className="space-y-2">
          <p className="hover:text-red-500 cursor-pointer">About Us</p>
          <p className="hover:text-red-500 cursor-pointer">Mitao Bhook</p>
          <p className="hover:text-red-500 cursor-pointer">Mitao Bhook - Scholarship</p>
          <p className="hover:text-red-500 cursor-pointer">Privacy Policy</p>
          <p className="hover:text-red-500 cursor-pointer">Careers</p>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center gap-3">
          <h1 className="text-red-600 font-bold text-xl">KFC</h1>
          {/* Social Media */}
          <div className="flex gap-4">
            <a href="#" className="hover:text-red-500">
              <Youtube size={20} />
            </a>
            <a href="#" className="hover:text-red-500">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-red-500">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Right Links */}
        <div className="space-y-2 text-right md:text-left">
          <p className="hover:text-red-500 cursor-pointer">Contact Us</p>
          <p className="hover:text-red-500 cursor-pointer">Store Locator</p>
          <p className="hover:text-red-500 cursor-pointer">Track Order</p>
          <p className="hover:text-red-500 cursor-pointer">Terms & Conditions</p>
          {/* App Download */}
          <div className="flex gap-3 justify-end md:justify-start mt-3">
            <img src= {app} alt="App Store" className="w-24" />
            <img src={Google} alt="Google Play" className="w-24" />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-700 pt-6 text-xs text-gray-400">
        <p>© 2025 KFC. All rights reserved</p>
        <p className="mt-3 md:mt-0">
          Powered by <span className="text-red-500">SimpleX Technology Solutions</span>
        </p>
      </div>
    </footer>
  );
}
