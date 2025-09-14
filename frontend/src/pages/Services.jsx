import React from "react";

// 1. Import your three, hand-picked local images with their correct extensions
import serviceGeneral from "../assets/images/service-general-final.png";
import serviceCosmetic from "../assets/images/service-cosmetic-final.png";
import serviceRestorative from "../assets/images/service-restorative-final.jpg";

const servicesData = [
  {
    title: "General Dentistry",
    description:
      "Comprehensive care for your everyday dental needs. We focus on maintaining your oral health and preventing future problems.",
    items: [
      "Routine Cleanings & Exams",
      "Fillings",
      "Root Canals",
      "Extractions",
    ],
    imageUrl: serviceGeneral,
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Achieve the brilliant, confident smile you've always wanted with our advanced cosmetic treatments.",
    items: [
      "Teeth Whitening",
      "Porcelain Veneers",
      "Dental Bonding",
      "Smile Makeovers",
    ],
    imageUrl: serviceCosmetic,
  },
  {
    title: "Restorative Dentistry",
    description:
      "Restore the function and appearance of your smile with our durable and natural-looking solutions for damaged or missing teeth.",
    items: [
      "Dental Implants",
      "Crowns & Bridges",
      "Dentures",
      "Full Mouth Rehabilitation",
    ],
    imageUrl: serviceRestorative,
  },
];

const Services = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Our Services</h1>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            We offer a wide range of dental services to meet all your needs.
            From routine check-ups to complete smile makeovers, our team is here
            to help you achieve optimal oral health.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image Column */}
              <div className="w-full md:w-1/2">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Content Column */}
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-700 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center">
                      <svg
                        className="w-5 h-5 text-blue-600 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
