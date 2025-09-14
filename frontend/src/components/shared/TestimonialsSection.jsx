import React from "react";
import TestimonialItem from "../ui/TestimonialItem"; // Import our reusable item

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-white">
      {" "}
      {/* White background to contrast the gray services section */}
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">What Our Patients Say</h2>
        {/* A responsive grid for the testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TestimonialItem
            quote="The best dental experience I've ever had. Professional, friendly, and painless!"
            author="Aisha Khan"
            location="Smile City"
          />
          <TestimonialItem
            quote="Dr. Hasnain and the team are fantastic. They made me feel comfortable and the results were amazing."
            author="Bilal Ahmed"
            location="Smile City"
          />
          <TestimonialItem
            quote="I used to be afraid of the dentist, but not anymore. I highly recommend Hasnain Dentals to everyone."
            author="Fatima Zahra"
            location="Smile City"
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
