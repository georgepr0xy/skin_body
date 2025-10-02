import React from 'react';

const ConsultationCTA = () => {
  return (
    <section className="flex flex-col md:flex-row bg-[#fef6f2]">
      {/* Left Image Section */}
      <div className="md:w-1/2 w-full">
        <img
          src="/images/skincare-hands.jpg" // Replace with actual path
          alt="Skincare hands"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Section */}
      <div className="md:w-1/2 w-full flex flex-col justify-center items-start p-8 md:p-20 relative bg-[#fef6f2] rounded-tl-[150px]">
        <h2 className="text-4xl text-[#f1673a] font-semibold mb-6 leading-snug">
          Let’s Begin Your Skincare Journey
        </h2>
        <p className="text-[#551d1c] mb-8">
          Ready to achieve radiant, healthy skin? Let us help you get started today.
        </p>
        <button className="bg-[#f1673a] text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#e25628] transition">
          <span role="img" aria-label="phone">📞</span> Book your consultation
        </button>

        {/* Optional Decorative Face Illustration - if applicable */}
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none hidden md:block">
          <img src="/images/face-line-art.png" alt="decorative face" />
        </div>
      </div>
    </section>
  );
};

export default ConsultationCTA;
