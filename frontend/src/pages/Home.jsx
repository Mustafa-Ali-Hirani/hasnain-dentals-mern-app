import React from "react";
import { Link } from "react-router-dom";

// Import updated hero banner image
import heroBanner from "../assets/images/hero-banner.png";
import ServiceCard from "../components/shared/ServiceCard";

// Data for our page sections
const servicesPreview = [
  {
    title: "General Dentistry",
    description:
      "Routine check-ups, cleanings, and preventative care to keep your smile healthy and bright.",
    linkTo: "/services",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with our advanced cosmetic treatments, including whitening and veneers.",
    linkTo: "/services",
  },
  {
    title: "Restorative Dentistry",
    description:
      "Solutions like implants and crowns to restore the function and appearance of your teeth.",
    linkTo: "/services",
  },
];

const testimonials = [
  {
    quote:
      "This is the best dental experience I have ever had. The staff is friendly, professional, and truly cares about their patients.",
    name: "Yousuf Ali",
    city: "Smile City",
  },
  {
    quote:
      "I used to be terrified of the dentist, but Hasnain Dentals changed everything. They are so gentle and reassuring.",
    name: "Jane Smith",
    city: "Toothville",
  },
];

const Home = () => {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative w-full">
        <img src={heroBanner} alt="Hero Banner" className="w-full h-auto" />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
              Your Smile, Our Priority
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white">
              Comprehensive Dental Care with a Personal Touch
            </p>
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Services Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Our Services
          </h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            We provide a wide range of services to ensure your dental health is
            at its best.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesPreview.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                linkTo={service.linkTo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            What Our Patients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-lg">
                <p className="text-gray-700 italic text-lg mb-6">
                  "{testimonial.quote}"
                </p>
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action (CTA) Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Achieve Your Perfect Smile?
          </h2>
          <p className="text-lg mb-8">
            Schedule your consultation today and take the first step towards a
            healthier, more confident you.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-200"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
