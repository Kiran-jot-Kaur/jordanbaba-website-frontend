import React from 'react';
import { Search, Camera, User, FileText, BadgeDollarSign, Menu } from 'lucide-react';

const MainHeader = ({ toggleMobileMenu }) => {
  return (
    <div className="bg-white py-4 px-4 md:px-8 shadow-sm relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Logo Area */}
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex flex-col">
            <h1 className="text-3xl font-extrabold text-[#D32F2F] tracking-tighter">
              JORDAN<span className="text-green-700">BABA</span>
            </h1>
            <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">
              Ecommerce Solution
            </span>
          </div>
          {/* Mobile Menu Trigger */}
          <button onClick={toggleMobileMenu} className="lg:hidden p-2 text-gray-600">
            <Menu size={28} />
          </button>
        </div>

        {/* Search Bar - Flex Grow to take available space */}
        <div className="w-full max-w-2xl flex relative">
          <input 
            type="text" 
            placeholder="Enter a keyword to search products" 
            className="w-full border border-gray-300 rounded-l-md py-2.5 px-4 focus:outline-none focus:border-[#D32F2F] text-sm"
          />
          <button className="absolute right-24 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <Camera size={20} />
          </button>
          <button className="bg-[#D32F2F] text-white px-8 py-2.5 rounded-r-md font-medium hover:bg-red-700 transition-colors flex items-center gap-2">
            Search
          </button>
        </div>

        {/* User Actions - Hidden on Mobile, shown on Large screens */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-2 group cursor-pointer">
            <User size={28} className="text-gray-600 group-hover:text-[#D32F2F]" />
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-gray-500">Become a</span>
              <span className="font-bold text-gray-800 text-sm">Supplier</span>
            </div>
          </div>

          <div className="flex items-center gap-2 group cursor-pointer">
            <FileText size={28} className="text-gray-600 group-hover:text-[#D32F2F]" />
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-gray-500">Request for</span>
              <span className="font-bold text-gray-800 text-sm">Quotations</span>
            </div>
          </div>

          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
               <User size={28} className="text-gray-600 group-hover:text-[#D32F2F]" />
               <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-gray-500">Welcome</span>
              <span className="font-bold text-gray-800 text-sm">Sign In / Register</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MainHeader;
