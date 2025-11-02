import React from 'react';
import { motion } from 'framer-motion';

import Logo1 from '/public/brand1.png';
import Logo2 from '/public/brand2.png';
import Logo3 from '/public/brand3.png';
import Logo4 from '/public/brand1.png';
import Logo5 from '/public/brand2.png';
import Logo6 from '/public/brand3.png';
import Logo7 from '/public/brand1.png';
import Logo8 from '/public/brand2.png';
import Logo9 from '/public/brand3.png';
import Logo10 from '/public/brand1.png';

const BrandLogos = () => {
  const logos = [Logo1, Logo2, Logo3, Logo4, Logo5, Logo6, Logo7, Logo8, Logo9, Logo10];

  // Repeat logos 20 times to create impression of more logos
  const duplicatedLogos = [
    ...logos, ...logos, ...logos, ...logos, ...logos, 
    ...logos, ...logos, ...logos, ...logos, ...logos,
    ...logos, ...logos, ...logos, ...logos, ...logos,
    ...logos, ...logos, ...logos, ...logos, ...logos
  ];

  return (
    <div className="overflow-hidden w-full py-16 bg-[#F9FAFB]">
      <div className="text-center">
        {/* Modern Title Section */}
        <div className="mb-12 px-4">
          <div className="relative inline-block max-w-[1200px] mx-auto">
            <h2 className="text-4xl font-bold text-[#0A2342] 
              relative z-10
              after:absolute after:-bottom-3 after:left-1/2 after:transform after:-translate-x-1/2 
              after:w-24 after:h-1 after:bg-[#1A5F7A]">
              We supply salt to the
              most renowned food brands in Bangladesh
            </h2>
          </div>
        </div>

        {/* Logo Carousel */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex items-center"
            animate={{
              x: [0, '-50%'],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 60,
                ease: "linear",
              },
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-8 flex items-center justify-center"
                style={{ width: `${100 / logos.length}%` }}
              >
                <div className="h-16 w-32 flex items-center justify-center">
                  <img 
                    src={logo} 
                    alt={`Brand logo ${(index % logos.length) + 1}`} 
                    className="max-h-full max-w-full object-contain opacity-100"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BrandLogos;