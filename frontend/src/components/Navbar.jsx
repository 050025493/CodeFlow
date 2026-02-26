
import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);         {/* State to manage mobile menu visibility */}

  return (
    <>
      
      <nav className="sticky top-4 bg-slate-950 shadow p-3 flex justify-between items-center rounded-full w-[95%] max-w-5xl mx-auto px-6 border-2 border-slate-700 z-30">
        
        {/* Logo Section */}
        <div className="flex space-x-1 items-center cursor-pointer">
          <img src="/logo.png" alt="Logo" className="w-6 h-6 inline-block mr-2" />
          <div className="text-lg font-bold font-sans text-white">
            <span>Code</span>
            <span className="text-cyan-400">Flow</span>
          </div>
        </div>

        {/* Navigation Link for Desktop */}
        <div className="hidden md:flex gap-8 text-slate-100 font-bold font-sans text-lg">
          <a href="#hero" className="hover:bg-slate-600 rounded-full px-4 py-1 transition-colors">Home</a>
          <a href="#features" className="hover:bg-slate-600 rounded-full px-4 py-1 transition-colors">Features</a>
          <a href="#pricing" className="hover:bg-slate-600 rounded-full px-4 py-1 transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:bg-slate-600 rounded-full px-4 py-1 transition-colors">Testimonials</a>
        </div>

        {/* Hamburger Menu for Mobile */}
        <button 
          className="md:hidden text-slate-100 focus:outline-none p-1 cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Mobile Menu */}
      <div 
        className={`fixed top-0 right-0 h-full w-64 bg-slate-950 border-l-2 border-slate-700 z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <div className="text-lg font-bold font-sans text-white">
            <span>Code</span><span className="text-cyan-400">Flow</span>
          </div>
          {/* Close Button */}
          <button 
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white focus:outline-none cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

       
        <div className="flex flex-col gap-4 p-6 mt-4">
          <a href="#" className="text-slate-100 font-bold text-lg hover:text-cyan-400 transition-colors">Home</a>
          <a href="#" className="text-slate-100 font-bold text-lg hover:text-cyan-400 transition-colors">Features</a>
          <a href="#" className="text-slate-100 font-bold text-lg hover:text-cyan-400 transition-colors">Pricing</a>
          <a href="#" className="text-slate-100 font-bold text-lg hover:text-cyan-400 transition-colors">Testimonials</a>
        </div>
      </div>
    </>
  );
}

      
{/*
  This Navbar component includes:
  A logo section with an image and styled text.
  Navigation links for desktop view.
  A mobile hamburger menu that toggles a sidebar.
  Responsive design using Tailwind CSS classes.
  and js logic is simple and straightforward, using useState to manage the visibility of the mobile menu. The mobile menu slides in from the right and includes a close button, while a semi-transparent backdrop is displayed when the menu is open to focus attention on the menu.
*/}