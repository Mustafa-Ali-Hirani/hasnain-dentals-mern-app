import React from "react";
import ContactForm from "../components/shared/ContactForm";
import MapEmbed from "../components/shared/MapEmbed";

const Contact = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
          <p className="text-lg text-gray-600 mt-2">
            We'd love to hear from you. Reach out with any questions or to
            schedule an appointment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Column: Contact Form */}
          <div>
            {" "}
            {/* <-- THIS DIV WAS MISSING */}
            <ContactForm /> {/* <-- THIS COMPONENT WAS MISSING */}
          </div>

          {/* Right Column: Contact Info & Map */}
          <div className="space-y-8 mt-12 md:mt-0">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Location
              </h3>
              <p className="text-gray-700 leading-relaxed">
                123 Dental Street, Smile City, ST 12345
              </p>
              <p className="text-gray-700 leading-relaxed">
                Email: contact@hasnaindentals.com
              </p>
              <p className="text-gray-700 leading-relaxed">
                Phone: +92-333-345-2065
              </p>
            </div>

            <div className="h-80">
              <MapEmbed />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
