import React from "react";
import { Link } from "react-router-dom";
import heroBanner from "../../assets/hero-banner.jpg"; // This is the correct path

const Hero = () => {
  return (
    // Main container for the hero section
    // 'relative': Allows us to position child elements absolutely within this container.
    // 'h-screen': Makes the section take up the full height of the viewport.
    <section
      className="relative h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      {/* This is a semi-transparent overlay to make the text more readable. */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* This div holds the content and centers it. */}
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center h-full text-center">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Exceptional Dental Care, Personalized For You
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Welcome to Hasnain Dentals, where your healthy smile is our top
          priority. We combine modern technology with a gentle touch.
        </p>

        {/* Call to Action Button */}
        <Link
          to="/contact"
          className="bg-amber-400 text-slate-800 px-8 py-4 rounded-sm hover:bg-amber-500 uppercase tracking-wider font-semibold text-lg"
        >
          Request an Appointment
        </Link>
      </div>
    </section>
  );
};

export default Hero;
