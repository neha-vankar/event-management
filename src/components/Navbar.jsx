import React, { useState } from "react";
import logo from "../logo.png";

import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0B1020]/90 backdrop-blur-md z-50 shadow-lg">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">

        <div className="flex items-center gap-3">

          <img
            src={logo}
            alt="Logo"
            className="h-12 w-12 object-contain"
          />

          <div>
            <h1 className="text-white font-bold text-xl">
              Neha's Events
            </h1>

            <p className="text-yellow-400 text-xs">
              Event Planner
            </p>
          </div>

        </div>

        <ul className="hidden lg:flex items-center gap-8 text-white font-medium">

          <li>
            <a href="#home" className="hover:text-yellow-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-yellow-400 duration-300">
              Services
            </a>
          </li>

          <li>
            <a href="#events" className="hover:text-yellow-400 duration-300">
              Events
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-yellow-400 duration-300">
              Gallery
            </a>
          </li>

          <li>
            <a href="#testimonials" className="hover:text-yellow-400 duration-300">
              Testimonials
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-400 duration-300">
              Contact
            </a>
          </li>

        </ul>

        

        <div className="hidden lg:block">

          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
            Book An Event
          </button>

        </div>

   

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="lg:hidden bg-[#0B1020] px-6 pb-6">
          <ul className="flex flex-col gap-5 text-white text-lg">
            <li><a href="#home" className="cursor-pointer hover:text-yellow-500">Home</a></li>
            <li><a href="#about" className="cursor-pointer hover:text-yellow-500">About</a></li>
            <li><a href="#services" className="cursor-pointer hover:text-yellow-500">Services</a></li>
            <li><a href="#events" className="cursor-pointer hover:text-yellow-500">Events</a></li>
            <li><a href="#gallery" className="cursor-pointer hover:text-yellow-500">Gallery</a></li>
            <li><a href="#testimonials" className="cursor-pointer hover:text-yellow-500">Testimonials</a></li>
            <li><a href="#contact" className="cursor-pointer hover:text-yellow-500">Contact</a></li>

          </ul>

          <button className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition">
            Book An Event
          </button>

        </div>

      )}

    </nav>
  );
}