import React from 'react';
// We no longer need to import the image or the video.

const About = () => {
  // 1. Define the paths as simple strings.
  // The '/' at the beginning correctly points to the 'public' folder.
  const teamImageUrl = '/images/team.jpg';
  const officeTourVideoUrl = '/videos/office-tour.mp4';

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">About Hasnain Dentals</h1>
          <p className="text-lg text-gray-600 mt-2 max-w-3xl mx-auto">
            Your smile is our top priority. We are dedicated to providing you with the personalized, gentle care that you deserve.
          </p>
        </div>

        {/* Main Content Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          {/* Image Column */}
          <div className="w-full md:w-5/12">
            {/* 2. Use the string variable directly as the 'src' */}
            <img 
              src={teamImageUrl} 
              alt="The team at Hasnain Dentals" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Text Content Column */}
          <div className="w-full md:w-7/12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Philosophy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At Hasnain Dentals, we believe that a visit to the dentist should be a positive and stress-free experience. Our team is committed to building a foundation of trust with our patients by treating each individual with respect and providing an exceptional standard of care. We understand that some patients may feel anxious, and we strive to create a comfortable and relaxing environment.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We are passionate about patient education and preventive care. We work with you to create a personalized treatment plan that not only addresses your immediate needs but also helps you maintain a healthy, beautiful smile for a lifetime. Our goal is to help you achieve and maintain optimal oral health through state-of-the-art technology and a compassionate approach.
            </p>
          </div>
        </div>

        {/* Video Tour Section */}
        <div className="text-center border-t pt-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Take a Tour of Our Clinic</h2>
          <div className="max-w-4xl mx-auto">
            {/* 3. Use the string variable directly as the 'src' for the video */}
            <video 
              src={officeTourVideoUrl} 
              className="w-full rounded-lg shadow-lg"
              controls
              muted
              loop
              playsInline
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;