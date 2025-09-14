import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    // <footer> is a semantic tag for the bottom of the page.
    // bg-gray-800: sets a dark gray background.
    // text-white: sets the text color to white.
    // p-8: adds a large amount of padding.
    <footer className="bg-gray-800 text-white p-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Column 1: Brand and Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Hasnain Dentals</h2>
          <p className="mb-4">
            Providing top-quality dental care with a personal touch. Your smile
            is our priority.
          </p>
          <p>
            &copy; {new Date().getFullYear()} Hasnain Dentals. All Rights
            Reserved.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-blue-400">
                Services
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-400">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p>123 Dental Street, Smile City, ST 12345</p>
          <p>
            Email:{" "}
            <a
              href="mailto:contact@hasnaindentals.com"
              className="hover:text-blue-400"
            >
              contact@hasnaindentals.com
            </a>
          </p>
          <p>Phone: +92-333-345-2065</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
