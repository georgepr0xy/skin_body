import React from 'react';

const SkincareExperts = () => {
  const experts = [
    {
      id: 1,
      name: 'Michael Kim',
      title: 'Senior Esthetician',
      image: 'michael-kim.jpg', // Replace with actual image
    },
    {
      id: 2,
      name: 'Sophia Chen',
      title: 'Skin Health Consultant',
      image: 'sophia-chen.jpg',
    },
    {
      id: 3,
      name: 'Ava Martinez',
      title: 'Anti-Aging Specialist',
      image: 'ava-martinez.jpg',
    },
  ];

  return (
    <section className="bg-[#fdf8f5] text-[#522e2e]">
      {/* Top banner */}
      <div className="bg-[#522e2e] text-[#f18c6e] p-10 rounded-br-[200px] relative">
        <div className="max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready for radiant skin?
          </h2>
          <p className="text-[#fdd9c9] mb-6">
            Start your journey to healthier, glowing skin with our personalized skincare
            solutions. Whether you're looking to rejuvenate, hydrate, or address specific
            concerns, our experts are here to help.
          </p>
          <button className="bg-[#f18c6e] text-[#522e2e] px-6 py-3 rounded-full hover:bg-[#e97a58] transition flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v10a2 2 0 01-2 2z" />
            </svg>
            Book your consultation
          </button>
        </div>

        {/* Sustainable beauty box */}
        <div className="absolute top-1/2 right-10 transform -translate-y-1/2">
          <div className="flex items-start gap-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-[#f18c6e]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.24 7.76l-1.48-1.48M7.76 16.24l-1.48-1.48M15 12h.01M9 12h.01M12 15v.01M12 9v.01M12 21v-3M12 6V3M4 12H1m22 0h-3" />
            </svg>
            <div className="text-[#fdf8f5]">
              <h4 className="font-semibold mb-1">Sustainable beauty</h4>
              <p className="text-[#fdd9c9] max-w-xs">
                Our eco-conscious approach ensures that our products are kind to the
                environment and your skin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Experts section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
          <h3 className="text-2xl md:text-3xl font-semibold">
            Meet our skincare experts
          </h3>
          <button className="bg-[#522e2e] text-[#fdf8f5] px-6 py-3 rounded-full hover:bg-[#3e1e1e] transition">
            View all team &rarr;
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {experts.map((expert) => (
            <div key={expert.id} className="text-center">
              <div className="w-full h-auto rounded-[50px] overflow-hidden mb-4">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold">{expert.name}</h4>
              <p className="text-sm">{expert.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkincareExperts;