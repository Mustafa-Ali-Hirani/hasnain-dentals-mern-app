import React from 'react';

const MapEmbed = () => {
  return (
    // This div ensures the iframe fits its container perfectly.
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <iframe 
        // IMPORTANT: PASTE YOUR UNIQUE "src" URL FROM GOOGLE MAPS HERE
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d231641.64605724468!2d66.88002728632706!3d24.884309513375847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1smedicare%20dental%20hospital%20karachi!5e0!3m2!1sen!2s!4v1756698879668!5m2!1sen!2s"
        
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen="" // This attribute is now camelCase
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade" // This attribute is now camelCase
      ></iframe>
    </div>
  );
};

export default MapEmbed;