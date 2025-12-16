"use client";
import { useState } from 'react';
import TopBar from '../components/TopBar';
import MainHeader from '../components/MainHeader';
import CategoryNav from '../components/CategoryNav';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="sticky top-0 z-50">
        <TopBar />
        <MainHeader toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <CategoryNav />
      </header>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-50 p-4 overflow-y-auto">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-4 right-4 text-2xl font-bold"
          >
            &times;
          </button>
          <div className="mt-10 flex flex-col gap-4 text-lg font-medium text-gray-800">
            <a href="#" className="border-b py-2">Sign In / Register</a>
            <a href="#" className="border-b py-2">Categories</a>
            <a href="#" className="border-b py-2">Request Quotations</a>
            <a href="#" className="border-b py-2">About Us</a>
          </div>
        </div>
      )}

      {/* 3. Page Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="bg-white p-12 rounded-lg shadow-sm text-center">
          <h2 className="text-2xl font-bold text-gray-800">Content goes here</h2>
          <p className="text-gray-500 mt-2">The header above is fully responsive and Tailwind-styled.</p>
        </div>
      </main>
    </div>
  );
}
