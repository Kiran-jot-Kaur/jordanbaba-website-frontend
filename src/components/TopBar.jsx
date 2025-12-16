import React from 'react';
import { Facebook, Linkedin, Instagram, Twitter, ChevronDown, Globe, Flag } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-[#1a1a1a] text-gray-300 text-xs py-2 px-4 md:px-8 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left Links - Hidden on very small mobile */}
        <div className="hidden md:flex gap-6">
          {['Home', 'About Us', 'Our Products', 'Contact Us'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors duration-200">
              {item}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          {/* Currency / Language */}
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <div className="border border-gray-500 rounded-full w-4 h-4 flex items-center justify-center text-[10px]">$</div>
            <span>English-USD</span>
            <ChevronDown size={12} />
          </div>

          {/* Country */}
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <Flag size={12} />
            <span>Country</span>
            <ChevronDown size={12} />
          </div>

          {/* Social Icons */}
          <div className="flex gap-2 ml-2">
            <Facebook size={16} className="cursor-pointer hover:text-blue-500" />
            <Twitter size={16} className="cursor-pointer hover:text-blue-400" />
            <Instagram size={16} className="cursor-pointer hover:text-pink-500" />
            <Linkedin size={16} className="cursor-pointer hover:text-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
