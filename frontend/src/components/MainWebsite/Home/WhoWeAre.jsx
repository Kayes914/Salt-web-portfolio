import React from 'react';
import backgroundImage1 from '/public/background1.jpeg';
import backgroundImage2 from '/public/background2.jpeg';
import aboutImage1 from '/public/about image.jpeg';
import aboutImage2 from '/public/about image 1.jpeg';

const WhoWeAre = () => {
  return (
    <>
      {/* First Section */}
      <div className="relative min-h-screen bg-white">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{
            backgroundImage: `url(${backgroundImage1})`, 
            backgroundAttachment: 'fixed',
            backgroundSize: 'cover'
          }}
        >
          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black opacity-30"></div>

          {/* Text Overlay */}
          <div className="absolute inset-0 flex items-end justify-center pb-24">
            <div className="text-center w-full px-4">
              <p className="text-6xl md:text-7xl font-['Oswald'] font-bold uppercase tracking-wide
                text-white
                opacity-100 max-w-[1200px] mx-auto">
                Transforming Salt 
                Production with 
                Innovation and 
                Sustainable Excellence
              </p>
            </div>
          </div>
        </div>

        {/* First Section Content */}
        <div className="relative z-10">
          <div className="w-full bg-white">
            <div className="mx-auto px-4 py-16" style={{maxWidth: '1200px'}}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
                {/* Left Column - Text Content */}
                <div className="md:col-span-3">
                  {/* Section Title */}
                  <div className="mb-6">
                    <span className="block text-2xl md:text-3xl font-['Playfair_Display'] text-gray-600 mb-2">
                      Welcome to
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-wide uppercase">
                      <span className="text-[#1A5F7A]">Horizon Salt</span>
                    </h2>
                  </div>

                  {/* Content */}
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-left">
                    Founded in 1970 by Mr. Ali Salem Bin Afif, Horizon Salt Innovations has been a pioneer in producing high-quality salt products in the Middle East. Mr. Bin Afif's vision and expertise led to the establishment of the region's first mechanical salt plant and vacuum salt factory, setting the foundation for superior salt production and paving the way for innovation, sustainability, and excellence in the salt industry.
                  </p>
                </div>

                {/* Right Column - Image */}
                <div className="md:col-span-2">
                  <div className="relative">
                    <div className="absolute -inset-3 bg-blue-100 rounded-2xl transform -rotate-6 z-0"></div>
                    <div className="relative z-10 bg-white p-1 rounded-2xl shadow-md">
                      <img 
                        src={aboutImage1}
                        alt="Horizon Salt Innovations Company" 
                        className="w-full h-[300px] object-cover rounded-2xl"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section */}
      <div className="relative min-h-screen bg-white">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{
            backgroundImage: `url(${backgroundImage2})`, 
            backgroundAttachment: 'fixed',
            backgroundSize: 'cover'
          }}
        >
          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black opacity-30"></div>

          {/* Text Overlay */}
          <div className="absolute inset-0 flex items-end justify-center pb-24">
            <div className="text-center w-full px-4">
              <p className="text-6xl md:text-7xl font-['Oswald'] font-bold uppercase tracking-wide
                text-white
                opacity-100 max-w-[1200px] mx-auto">
                Pioneering Quality 
                and Innovation in 
                Salt Production 
                and Global Technologies
              </p>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-10">
          <div className="w-full bg-white">
            <div className="mx-auto px-4 py-16" style={{maxWidth: '1200px'}}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
                {/* Right Column - Image */}
                <div className="md:col-span-2 order-2 md:order-1">
                  <div className="relative">
                    <div className="absolute -inset-3 bg-blue-100 rounded-2xl transform -rotate-6 z-0"></div>
                    <div className="relative z-10 bg-white p-1 rounded-2xl shadow-md">
                      <img 
                        src={aboutImage2}
                        alt="Horizon Salt Innovations" 
                        className="w-full h-[300px] object-cover rounded-2xl"
                      />
                    </div>
                  </div>
                </div>

                {/* Left Column - Text Content */}
                <div className="md:col-span-3 order-1 md:order-2">
                  {/* Section Title */}
                  <div className="mb-6">
                    <span className="block text-2xl md:text-3xl font-['Playfair_Display'] text-gray-600 mb-2">
                      Our Journey
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-wide uppercase">
                      <span className="text-[#1A5F7A]">Innovation & Growth</span>
                    </h2>
                  </div>

                  {/* Content */}
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-left">
                    Over the decades, Horizon Salt Innovations has continuously evolved, investing in cutting-edge technologies and sustainable practices. Our commitment to quality has positioned us as a leading salt producer in the region, supplying premium salt products to diverse industries including food processing, agriculture, and industrial applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhoWeAre;
