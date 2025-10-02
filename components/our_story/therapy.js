import React from "react";
import Image from "next/image";

const HydrationTherapySection = () => {
  return (
    <section className="bg-[#fef6f2] py-16 px-6 md:px-24 text-[#551d1c]">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <div>
          <h2 className="text-4xl font-semibold mb-2">Hydration therapy</h2>
          <p className="text-base">
            Transform your skin with expert care tailored to your unique needs.
          </p>
        </div>
        <button className="mt-6 md:mt-0 bg-[#f1673a] text-white px-5 py-3 rounded-xl hover:bg-[#e25628] transition flex items-center gap-2">
          <span role="img" aria-label="phone">📞</span> Book a consultation
        </button>
      </div>

      {/* Image */}
      <div className="w-full mb-12">
        <Image
          src="/photo/hydration.jpg" // ✅ place your image in `public/photo/hydration.jpg`
          alt="Hydration therapy treatment"
          width={1000}
          height={600}
          className="rounded-tr-[100px] w-full h-auto object-cover"
        />
      </div>

      {/* Description */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold mb-4">What is hydration therapy?</h3>
        <p className="text-sm leading-relaxed">
          Hydration therapy is designed to restore moisture to your skin,
          improve elasticity, and give you a refreshed, glowing complexion.
          Ideal for dry or dehydrated skin, this treatment uses advanced
          techniques and products to deliver lasting hydration.
        </p>
      </div>
    </section>
  );
};

export default HydrationTherapySection;
