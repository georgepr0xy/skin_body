import React from 'react';

const experts = [
  {
    name: "Michael Kim",
    role: "Senior Esthetician",
    img: "/images/michael-kim.jpg", // Replace with actual image paths
    rounded: "rounded-bl-[80px]",
  },
  {
    name: "Sophia Chen",
    role: "Skin Health Consultant",
    img: "/images/sophia-chen.jpg",
    rounded: "rounded-full",
  },
  {
    name: "Ava Martinez",
    role: "Anti-Aging Specialist",
    img: "/images/ava-martinez.jpg",
    rounded: "rounded-tr-[80px]",
  },
];

const ExpertTeam = () => {
  return (
    <section className="bg-[#fef6f2] py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl font-semibold text-[#551d1c] mb-10">
        Our skincare experts
      </h2>

      <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-10">
        {experts.map((expert, idx) => (
          <div key={idx} className="text-center">
            <img
              src={expert.img}
              alt={expert.name}
              className={`w-48 h-56 object-cover mx-auto ${expert.rounded}`}
            />
            <h3 className="text-xl font-semibold text-[#551d1c] mt-4">
              {expert.name}
            </h3>
            <p className="text-[#551d1c]">{expert.role}</p>
          </div>
        ))}
      </div>

      <button className="bg-[#551d1c] text-white px-6 py-3 rounded-full hover:bg-[#3f1414] transition duration-300">
        Meet our team →
      </button>
    </section>
  );
};

export default ExpertTeam;
