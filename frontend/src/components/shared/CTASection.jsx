import React from "react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    // We use a blue background to draw the user's eye.
    <section className="bg-blue-600 text-white">
      <div className="container mx-auto py-16 px-8 text-center">
        {/* Main headline for the CTA */}
        <h2 className="text-3xl font-bold mb-4">
          Ready to Achieve Your Perfect Smile?
        </h2>

        {/* Supporting text */}
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Don't wait any longer. Schedule a consultation with our expert team
          today and take the first step towards a healthier, more confident
          smile.
        </p>

        {/* The main call to action button, styled differently to stand out. */}
        <Link
          to="/contact"
          className="bg-white text-blue-600 px-8 py-4 rounded-sm hover:bg-gray-200 uppercase tracking-wider font-bold text-lg"
        >
          Book Your Appointment
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
