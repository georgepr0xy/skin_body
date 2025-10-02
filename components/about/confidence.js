import { imageConfigDefault } from 'next/dist/shared/lib/image-config';
import React from 'react';
import Image from 'next/image';

const ConfidenceSection = () => {
  return (
    <section className="bg-[#fef6f2] py-16 px-6 md:px-20 space-y-20">
      
      {/* Section 1: Image Left, Text Right */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        <img
          src="/photo/right_reverse.jpg" // ⬅️ Replace with actual path
          alt="Relaxing facial"
          className="w-300px md:w-1/2 rounded-tr-[80px] object-cover"
        />
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-semibold text-[#551d1c] mb-4">
            Our mission: your confidence
          </h2>
          <p className="text-[#551d1c] mb-3">
            We believe that great skin is the foundation of self-confidence.
          </p>
          <p className="text-[#551d1c]">
            Our mission is to empower you with the knowledge, tools, and treatments you need to feel your best inside and out.
          </p>
        </div>
      </div>

      {/* Section 2: Image Right, Text Left */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-10">
        <img
          src="/photo/left_reverse.jpg" // ⬅️ Replace with actual path
          alt="Confident woman with towel"
          className="w-300px md:w-1/2 rounded-bl-[80px] object-cover"
        />
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-semibold text-[#551d1c] mb-4">
            What sets us apart
          </h2>
          <p className="text-[#551d1c] mb-4">
            With years of experience, a client-first philosophy, and a commitment to excellence.
          </p>
          <ul className="list-disc list-inside text-[#551d1c] space-y-2">
            <li><strong>Experienced Specialists:</strong> Certified professionals dedicated to your care.</li>
            <li><strong>Personalized Plans:</strong> Treatments tailored to your unique skin needs.</li>
            <li><strong>Safe & Effective Products:</strong> Only the best for your skin.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ConfidenceSection;
