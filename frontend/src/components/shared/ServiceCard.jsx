import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, linkTo }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 h-24">{description}</p>
      <Link to={linkTo} className="font-semibold text-blue-600 hover:text-blue-800">
        Learn More →
      </Link>
    </div>
  );
};

export default ServiceCard;