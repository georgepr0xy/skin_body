"use clients";
import React from 'react';
import Image from 'next/image';


const RadiantJourneySection = () => {
  return (
    <section className="bg-[#f9f1ed] py-12 px-4 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Image */}
        <div className="rounded-t-3xl overflow-hidden">
          <img
            src="/photo/journey.jpg"
            alt="Team of skincare specialists"
            className="w-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-8">
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#551d1c] mb-3">
              Your journey to radiant<br className="hidden md:block" /> skin starts here
            </h2>
            <p className="text-[#551d1c] text-base max-w-md">
              At Glisten, we blend science, care, and expertise to bring out the best in your skin.
            </p>
          </div>

          <div className="text-left md:text-right">
            <h3 className="text-2xl text-[#551d1c] font-semibold">10+</h3>
            <p className="text-[#551d1c]">
              Years providing expert<br /> skincare solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RadiantJourneySection;
