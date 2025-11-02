import React from 'react';
import { Link } from 'react-router-dom';
import WhoWeAre from './WhoWeAre';
import OurHistory from './OurHistory';
import BrandLogos from './BrandLogos';

const Hero = () => {
  return (
    <>
      <div className="relative h-screen w-full">
        {/* Video Background */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/intro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* 10% Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10 z-10"></div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white">
          {/* Established Text with Decorative Line */}
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-0.5 w-12 bg-white opacity-70"></div>
            <div className="text-xl md:text-2xl font-light tracking-widest opacity-80">
              EST. 1999
            </div>
            <div className="h-0.5 w-12 bg-white opacity-70"></div>
          </div>

          {/* Company Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Your Company Name
          </h1>
        </div>
      </div>

      {/* Brand Logos Section */}
      <BrandLogos />

      {/* Who We Are Section */}
      <WhoWeAre />

      {/* Our History Section */}
      <OurHistory />


    </>
  );
};

export default Hero;
