import React from "react";

import beforeAfter1 from "../assets/images/before-after-1.jpg";
import beforeAfter2 from "../assets/images/before-after-2.jpg";

const galleryImages = [
  {
    src: beforeAfter1,
    caption: "Complete Smile Makeover",
    description:
      "A combination of veneers and whitening to create a stunning, natural smile.",
  },
  {
    src: beforeAfter2,
    caption: "Professional Teeth Whitening",
    description:
      "Our advanced whitening treatment brightened this smile by several shades.",
  },
];

const Gallery = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Our Work</h1>
          <p className="text-lg text-gray-600 mt-2">
            See the amazing results and transformations we've achieved for our
            patients.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Image Container */}
              <div className="w-full h-64 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {image.caption}
                </h3>
                <p className="text-gray-600">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
