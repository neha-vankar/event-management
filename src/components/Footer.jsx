import React from "react";
import logo from "../logo.png";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0b0b0b] text-white pt-16 pb-6">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 md:grid-cols-2 gap-10">

        {/* Logo */}

        <div>

          <img
            src={logo}
            alt="Logo"
            className="h-16"
          />

          <p className="text-gray-400 mt-5 leading-7">
            We create unforgettable experiences with creativity,
            passion and perfection.
          </p>

          <div className="flex gap-4 mt-6">

            <a
              href="/"
              className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-500 transition flex items-center justify-center"
            >
              <FaFacebookF size={18} />
            </a>

            <a
              href="/"
              className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-500 transition flex items-center justify-center"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="/"
              className="w-10 h-10 rounded-full bg-gray-800 hover:bg-yellow-500 transition flex items-center justify-center"
            >
              <FaLinkedinIn size={18} />
            </a>

          </div>

        </div>

        {/* Quick Links */}

        <div>

          <h2 className="text-xl font-bold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400">

            <li><a href="/">Home</a></li>

            <li><a href="/">About Us</a></li>

            <li><a href="/">Services</a></li>

            <li><a href="/">Upcoming Events</a></li>

            <li><a href="/">Gallery</a></li>

            <li><a href="/">Contact</a></li>

          </ul>

        </div>

        {/* Services */}

        <div>

          <h2 className="text-xl font-bold mb-5">
            Services
          </h2>

          <ul className="space-y-3 text-gray-400">

            <li>Wedding Events</li>

            <li>Birthday Parties</li>

            <li>Baby Shower</li>

            <li>Corporate Events</li>

            <li>Anniversary</li>

            <li>Festival Events</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h2 className="text-xl font-bold mb-5">
            Contact Info
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-3">

              <Phone className="text-yellow-500" />

              <span>+91 98765 43210</span>

            </div>

            <div className="flex items-center gap-3">

              <Mail className="text-yellow-500" />

              <span>hello@nehasevents.com</span>

            </div>

            <div className="flex items-start gap-3">

              <MapPin className="text-yellow-500 mt-1" />

              <span>
                Vadodara,
                Gujarat,
                India
              </span>

            </div>

          </div>

        </div>

        {/* Newsletter */}

        <div>

          <h2 className="text-xl font-bold mb-5">
            Newsletter
          </h2>

          <p className="text-gray-400 mb-5">
            Subscribe to get updates on our latest events.
          </p>

          <div className="flex">

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-l-lg outline-none"
            />

            <button className="bg-yellow-500 hover:bg-yellow-600 px-5 rounded-r-lg transition">

              <Send />

            </button>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-gray-700 mt-12 pt-6">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-400">

          <p>
            © 2026 Neha's Events. All Rights Reserved.
          </p>

          <div className="flex gap-8 mt-4 md:mt-0">

            <a href="/">Privacy Policy</a>

            <a href="/">Terms & Conditions</a>

          </div>

        </div>

      </div>

    </footer>
  );
}