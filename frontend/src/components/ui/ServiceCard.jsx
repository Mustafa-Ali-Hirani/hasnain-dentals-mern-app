import React from "react";
import { Link } from "react-router-dom";

// This is a reusable card component.
// It accepts 'props' (properties) like title, description, and an icon.
// This allows us to use the same card style with different content.
const ServiceCard = ({ icon, title, description, linkTo }) => {
  return (
    // The main card container with styling.
    <div className="bg-white p-6 rounded-lg shadow-lg text-center">
      {/* Icon */}
      <div className="text-blue-600 mb-4">{icon}</div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-600 mb-4">{description}</p>

      {/* "Learn More" Link */}
      <Link to={linkTo} className="text-blue-600 font-semibold hover:underline">
        Learn More &rarr;
      </Link>
    </div>
  );
};

export default ServiceCard;
