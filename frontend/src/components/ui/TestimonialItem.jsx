import React from "react";

// This is a reusable component for a single testimonial.
// It accepts props for the quote, author, and location.
const TestimonialItem = ({ quote, author, location }) => {
  return (
    // Main container with a light background, padding, shadow, and rounded corners.
    <div className="bg-white p-6 rounded-lg shadow-lg">
      {/* The quote text. It's italicized and has a nice gray color. */}
      <p className="text-gray-600 italic mb-4">"{quote}"</p>

      {/* The author's name, bolded. */}
      <p className="text-gray-800 font-bold">{author}</p>

      {/* The author's location, in a smaller, lighter text. */}
      <p className="text-gray-500 text-sm">{location}</p>
    </div>
  );
};

export default TestimonialItem;
