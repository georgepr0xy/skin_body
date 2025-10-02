"use client";

import Image from "next/image";
import facial from "../public/hero/facial.jpg";
import massage from "../public/hero/massage.jpg";
import skincare from "../public/hero/skincare.jpg";

const Hero = () => {
  return (
    <section className="bg-[#FFF8F6] text-[#3B1E1E] py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-semibold mb-4">
              Personalized skincare solutions
            </h1>
            <p className="text-lg md:text-xl text-[#7C5C5C]">
              Transform your skin with expert care tailored to your unique needs.
            </p>
          </div>
          <button className="self-start md:self-center mt-4 md:mt-0 px-6 py-3 bg-[#FF744D] text-white font-medium rounded-lg hover:bg-[#ff5c2d] transition">
            📞 Book a consultation
          </button>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          <div className="rounded-tl-[200px] overflow-hidden h-[400px] sm:h-[500px] relative">
            <Image
              src={facial}
              alt="Facial treatment"
              fill
              className="object-cover"
            />
          </div>
          <div className="rounded-t-[120px] rounded-br-[120px] overflow-hidden h-[400px] sm:h-[500px] relative">
            <Image
              src={massage}
              alt="Massage therapy"
              fill
              className="object-cover"
            />
          </div>
          <div className="overflow-hidden h-[400px] sm:h-[500px] relative rounded-lg">
            <Image
              src={skincare}
              alt="Relaxed skin"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Logo Row */}
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 text-[#6E4B4B] text-lg font-semibold">
          <span>🟤 Grapho</span>
          <span>🔁 Iconic</span>
          <span>🪜 Logique</span>
          <span>🟤 Visuály</span>
          <span>〰️ WAYLINE</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
