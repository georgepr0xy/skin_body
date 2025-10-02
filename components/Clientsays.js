import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah L.',
      text: 'My skin has never felt better! The team truly understands my needs and provides the best care possible.',
      bg: 'bg-[#fcedcf]',
    },
    {
      id: 2,
      name: 'Sarah M.',
      text: 'My skin has never felt better! The team truly understands my needs and provides the best care possible.',
      bg: 'bg-[#fde3dd]',
      image: 'client-avatar.jpg', // Replace with actual avatar image path
    },
    {
      id: 3,
      name: 'Sarah M.',
      text: 'My skin has never felt better! The team truly understands my needs and provides the best care possible.',
      bg: 'bg-[#fde3dd]',
      image: 'client-avatar.jpg',
    },
    {
      id: 4,
      name: 'Sarah M.',
      text: 'My skin has never felt better! The team truly understands my needs and provides the best care possible.',
      bg: 'bg-[#fcedcf]',
    },
  ];

  return (
    <section className="bg-[#fdf8f5] py-16 px-4 text-[#522e2e]">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold mb-2">
          What our clients say
        </h2>
        <div className="flex justify-center items-center gap-2 text-[#522e2e]">
          <span>5/5</span>
          <div className="flex text-[#f18c6e]">
            {Array.from({ length: 5 }).map((_, idx) => (
              <svg
                key={idx}
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.46a1 1 0 00-.364 1.118l1.286 3.966c.3.922-.755 1.688-1.54 1.118l-3.39-2.46a1 1 0 00-1.175 0l-3.39 2.46c-.785.57-1.84-.196-1.54-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.04 9.394c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.286-3.967z" />
              </svg>
            ))}
          </div>
          <span>50 reviews on Google</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-center max-w-7xl mx-auto">
        {/* Left column */}
        <div className="space-y-6">
          {testimonials.slice(0, 2).map((t) => (
            <div
              key={t.id}
              className={`${t.bg} p-6 rounded-[30px] text-left`}
            >
              <div className="flex items-center mb-2">
                {t.image && (
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-8 h-8 rounded-full mr-2"
                  />
                )}
                <h4 className="font-semibold">{t.name}</h4>
              </div>
              <p>{t.text}</p>
            </div>
          ))}
        </div>

        {/* Middle video */}
        <div className="relative mx-auto w-full max-w-[300px] aspect-square rounded-[40px] overflow-hidden">
          <img
            src="testimonial-video.jpg" // Replace with actual video preview image
            alt="Testimonial Video"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#f18c6e] p-3 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M4.5 3.5v13l11-6.5-11-6.5z" />
            </svg>
          </button>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {testimonials.slice(2).map((t) => (
            <div
              key={t.id}
              className={`${t.bg} p-6 rounded-[30px] text-left`}
            >
              <div className="flex items-center mb-2">
                {t.image && (
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-8 h-8 rounded-full mr-2"
                  />
                )}
                <h4 className="font-semibold">{t.name}</h4>
              </div>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <button className="bg-[#522e2e] text-white px-6 py-3 rounded-full hover:bg-[#3e1e1e] transition">
          Read all testimonials &rarr;
        </button>
      </div>
    </section>
  );
};

export default Testimonials;