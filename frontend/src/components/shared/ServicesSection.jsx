import React from "react";
import ServiceCard from "../ui/ServiceCard"; // Import our reusable card

// A simple SVG icon for demonstration. In a real app, you might use a library like react-icons.
const GeneralIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12 mx-auto"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);
const CosmeticIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12 mx-auto"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 3v4M3 5h4M15 3v4M13 5h4M19 17v4M17 19h4M5 13v4M3 15h4M12 5v14M12 5a7 7 0 017 7h-2a5 5 0 00-5-5H7a5 5 0 00-5 5h2a7 7 0 017-7z"
    />
  </svg>
);
const ImplantIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12 mx-auto"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const ServicesSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Our Services</h2>
        {/* This creates a responsive grid. 1 column on small screens, 3 on large screens. */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            icon={<GeneralIcon />}
            title="General Dentistry"
            description="Routine check-ups, cleanings, and fillings to maintain your oral health."
            linkTo="/services"
          />
          <ServiceCard
            icon={<CosmeticIcon />}
            title="Cosmetic Dentistry"
            description="Enhance your smile with teeth whitening, veneers, and smile makeovers."
            linkTo="/services"
          />
          <ServiceCard
            icon={<ImplantIcon />}
            title="Dental Implants"
            description="A permanent solution for missing teeth that looks and feels natural."
            linkTo="/services"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
