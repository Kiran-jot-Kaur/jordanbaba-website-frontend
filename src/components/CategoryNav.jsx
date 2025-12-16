"use client"; // Required for useState
import React, { useState } from 'react';
import { Menu, ChevronRight, Wheat, FlaskConical, BrickWall, Droplets, Zap, Shirt, Pill } from 'lucide-react';
import { categories, agriFoodSubCategories } from '../data/navigation'; // Import data from step 2

const CategoryNav = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  // Helper to map string icon names to components
  const iconMap = {
    "Wheat": <Wheat size={18} />,
    "FlaskConical": <FlaskConical size={18} />,
    "BrickWall": <BrickWall size={18} />,
    "Droplets": <Droplets size={18} />,
    "Zap": <Zap size={18} />,
    "Shirt": <Shirt size={18} />,
    "Pill": <Pill size={18} />,
  };

  return (
    <div className="bg-white border-b border-gray-200 hidden lg:block relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8">
        
        {/* Categories List */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <div 
              key={cat.id}
              onMouseEnter={() => setActiveCategory(cat.name === "Agri-Food" ? "Agri-Food" : null)}
              className={`flex items-center gap-2 px-3 py-3 text-sm font-medium cursor-pointer transition-colors border-b-2 
                ${activeCategory === cat.name ? 'border-[#D32F2F] text-[#D32F2F]' : 'border-transparent text-gray-700 hover:text-[#D32F2F]'}`}
            >
              <span className="text-gray-400">{iconMap[cat.icon]}</span>
              <span className="whitespace-nowrap">{cat.name}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 px-4 py-3 font-bold text-gray-800 cursor-pointer hover:bg-gray-50">
          <Menu size={20} />
          <span>View All Categories</span>
        </div>
      </div>

      {/* MEGA MENU - Only shows when Agri-Food is hovered */}
      {activeCategory === "Agri-Food" && (
        <div 
          onMouseLeave={() => setActiveCategory(null)}
          className="absolute left-0 w-full bg-white shadow-xl border-t border-gray-100 z-50 animate-in fade-in duration-200"
        >
          <div className="max-w-7xl mx-auto flex min-h-[300px]">
            
            {/* Left Side: Sub Categories */}
            <div className="w-1/4 bg-gray-50 py-4">
              {agriFoodSubCategories.map((sub, index) => (
                <div key={index} className="flex items-center justify-between px-6 py-2.5 text-sm text-gray-700 hover:bg-white hover:text-[#D32F2F] hover:font-bold cursor-pointer transition-all">
                  {sub}
                  <ChevronRight size={14} className="text-gray-400" />
                </div>
              ))}
            </div>

            {/* Right Side: Featured Images (Based on screenshot) */}
            <div className="w-3/4 p-8 grid grid-cols-2 gap-6">
               {/* Demo Image Card 1 */}
               <div className="flex flex-col items-center">
                  <div className="h-40 w-full bg-orange-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=400&auto=format&fit=crop" alt="Citrus" className="object-cover w-full h-full hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="mt-2 text-[#D32F2F] font-medium">Agri-Food</h4>
                  <p className="text-xs text-gray-500">Citrus Fruit</p>
               </div>

               {/* Demo Image Card 2 */}
               <div className="flex flex-col items-center">
                  <div className="h-40 w-full bg-purple-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1596561339906-8c43734a946b?q=80&w=400&auto=format&fit=crop" alt="Berries" className="object-cover w-full h-full hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="mt-2 text-[#D32F2F] font-medium">Agri-Food</h4>
                  <p className="text-xs text-gray-500">Preserved Fruit</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryNav;
