"use client";
import React from 'react';
import Image from 'next/image';
import philosophy from '@/public/philosophy/Philosophy.jpg';


const SkincarePhilosophy = () => {
  return (
    <section className="bg-[#fefaf7] py-16 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#512d2d] mb-4">
          Our skincare philosophy
        </h2>
        <p className="text-[#512d2d] mb-8">
          At Glisten, we believe that healthy, glowing skin starts with the right care.
          Our team of specialists customizes treatments for each client to ensure optimal results.
        </p>

        <div className="flex justify-center mb-8">
          <div className="h-[300px] w-[800px] relative rounded-lg">
            <Image
              src={philosophy}
              alt="Skincare treatment"
              fill
              objectFit="cover"
              className=" rounded-lg"
            />
          </div>
        </div>

        <button className="bg-[#512d2d] text-white px-6 py-3 rounded-full hover:bg-[#3e2323] transition mb-12">
          Learn more about us
        </button>

        <div className="flex flex-col md:flex-row justify-center gap-12 text-[#512d2d]">
          <div>
            <h3 className="text-2xl font-bold">5,000+</h3>
            <p>Satisfied clients who trust us with their skincare.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">10+</h3>
            <p>Years providing expert skincare solutions.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">20,000+</h3>
            <p>Transformative treatments completed with care.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkincarePhilosophy;
