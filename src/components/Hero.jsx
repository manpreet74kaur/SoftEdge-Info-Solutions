import React, { useEffect, useState } from 'react';
import TextType from './../animated/TextAnimations/TextType/TextType';

function Hero() {
  const keywords = ['Solutions', 'Transformation', 'Delivery'];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % keywords.length);
    }, 2000); // Change word every 2 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="text-gray-800 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
        
        {/* Left side content */}
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center
          animate-fadeIn"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 leading-tight">
            Digital{' '}
            <span className="text-indigo-600 relative inline-block">
              {keywords[currentIndex]}
              <span className="absolute left-0 bottom-0 w-full h-2 bg-indigo-300 rounded animate-pulse"></span>
            </span>
          </h1>

          <p className="mb-8 text-xl max-w-xl">
            <TextType text="One stop solution for Document Management, Logistics and Technology." duration={1.5} />
          </p>

          <div className="flex justify-center md:justify-start">
           <a href="#contact"> <button className="inline-flex text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-300 border-0 py-3 px-8 rounded-lg shadow-lg text-lg font-semibold">
              Get In Touch With Us
            </button>
            </a>
          </div>
        </div>

        {/* Right side illustration */}
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
         <img src="company.png" alt="" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
