import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    // The main header container. We'll keep it clean and white.
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <nav className="container mx-auto flex justify-between items-center px-8 py-5">
        {/* LOGO: Now larger, bolder, and with a subtle hover effect. */}
        <div className="text-3xl font-bold uppercase tracking-wider text-gray-800 hover:opacity-80 transition-opacity duration-300">
          <Link to="/">Hasnain Dentals</Link>
        </div>

        {/* NAVIGATION LINKS: Now bold with an animated underline effect on hover. */}
        <div className="hidden md:flex space-x-10">
          {/* Each Link is 'relative' to position the animated underline. */}
          <Link
            to="/"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Home
          </Link>
          <Link
            to="/services"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Services
          </Link>
          <Link
            to="/about"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            About Us
          </Link>
          <Link
            to="/gallery"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Gallery
          </Link>
          <Link
            to="/blog"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className="relative font-bold text-slate-700 uppercase tracking-wider after:content-[''] after:absolute after:left-0 after:bottom-[-5px] after:w-full after:h-[2px] after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Contact
          </Link>
        </div>

        {/* BUTTON: Now with a gradient background, larger rounded corners, and a hover scale effect. */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300 uppercase tracking-wider font-semibold"
          >
            Book Now
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
