import React from 'react';
import ScrollReveal from './../animated/TextAnimations/ScrollReveal/ScrollReveal';
function Services() {
  return (
    <>
   
      <div id='services'>
      <div  className="flex flex-col lg:flex-row w-full mb-20 items-start lg:items-center gap-12 px-5 lg:px-0">
        {/* Left Section */}
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0">
          <blockquote className="text-2xl lg:text-4xl font-semibold italic text-gray-900 border-l-8 border-blue-600 pl-6 leading-relaxed drop-shadow-md">
            <span className="text-5xl text-blue-600 align-top select-none">“</span>
           
            <ScrollReveal
  baseOpacity={0}
  enableBlur={true}
  baseRotation={5}
  blurStrength={10}
>
            We are making our clients future-ready with digital solutions and transformation

            </ScrollReveal>

            <span className="text-5xl text-blue-600 align-bottom select-none">”</span>
          </blockquote>
        </div>

        {/* Right Section */}
        
        <div className="lg:w-1/2 w-full max-w-xl">


        
          <h3 className="text-lg font-medium text-red-700 uppercase tracking-wider mb-2">Get To Know</h3>
          <h1 className="text-4xl font-extrabold text-blue-800 mb-8 leading-tight">Who We Are</h1>

          <div className="space-y-8 text-gray-700">
            {[
              { title: '30+ Years Experience', desc: 'Established in 1994' },
              { title: 'Clientele', desc: '500+ Clients Across the Globe' },
              { title: 'Operational Excellence', desc: 'Handling Large Scale Operations' },
              { title: 'Custom Tailoring', desc: 'Tailored Solutions for Every Client' },
            ].map(({ title, desc }, idx) => (
              <div key={idx} className="group">
                <h2 className="text-2xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">{title}</h2>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <section className="text-gray-700 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-6">
            {[
              {
                title: 'Data Management',
                desc: 'SoftAge covers all the pillars of data management. Data is the new oil, and we are pioneers at managing it for you.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" />
                    <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
                  </svg>
                ),
              },
              {
                title: 'Logistics',
                desc: 'We are adept at handling massive scale operations with operational excellence. Our peak volume has reached 4 Lac per day.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 4h13v13H3z" />
                    <path d="M16 8h4l1 3v6h-5V8z" />
                    <circle cx="5.5" cy="18.5" r="1.5" />
                    <circle cx="18.5" cy="18.5" r="1.5" />
                  </svg>
                ),
              },
              {
                title: 'Technology',
                desc: 'We are helping our clients to be future-ready, with digital and data-driven solutions. We have recently started exploring AI.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="8" y="8" width="8" height="8" rx="1" />
                    <path d="M2 12h2M20 12h2M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ),
              },
            ].map(({ title, desc, icon }, idx) => (
              <div key={idx} className="p-6 md:w-1/3 w-full">
                <div className="flex flex-col h-full  rounded-lg p-8 shadow-lg hover:shadow-2xl transition-shadow duration-400 group">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 mr-5 inline-flex items-center justify-center rounded-full bg-red-600 text-white group-hover:bg-red-700 transition-colors duration-300">
                      {icon}
                    </div>
                    <h2 className="text-2xl font-semibold text-blue-900 group-hover:text-blue-700 transition-colors duration-300">{title}</h2>
                  </div>
                  <p className="leading-relaxed text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Marquee */}
      <section className="text-gray-600 body-font py-20 ">
        <div className="container px-5 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">Our Clients</h2>
            <h1 className="text-5xl font-extrabold text-blue-900 mt-4">Trusted by Leading Brands</h1>
            <p className="mt-5 text-lg max-w-2xl mx-auto text-gray-700">
              We are proud to have worked with 500+ clients across various industries worldwide.
            </p>
          </div>

          {/* Marquee container */}
          <div className="relative overflow-hidden">
            <div className="animate-marquee whitespace-nowrap flex space-x-16 text-3xl font-extrabold text-gray-700 uppercase tracking-widest select-none">
              {[
                'Accenture',
                'Indigo',
                'Deloitte',
                'TCS',
                'Capgemini',
                'Cognizant',
                'Infosys',
                'IBM',
                'Wipro',
                'Tech Mahindra',
              ].map((client, i) => (
                <span key={i} className="hover:text-blue-600 transition-colors cursor-default">{client}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Marquee Animation CSS */}
        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
            .animate-marquee {
              animation: marquee 20s linear infinite;
            }
          `}
        </style>
      </section>
      </div>
    </>
  );
}

export default Services;
