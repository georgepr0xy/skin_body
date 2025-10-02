import React from 'react';

const WhyTrustGlisten = () => {
  return (
    <section className="bg-[#fdf8f5] py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src="trust-glisten.jpg"
            alt="Why trust Glisten"
            className="w-[350px] md:w-[450px] rounded-[50%] object-cover"
          />
        </div>

        {/* Content */}
        <div className="text-[#522e2e]">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Why trust Glisten
          </h2>
          <p className="mb-6 text-[#704c4c] max-w-xl">
            With years of experience, cutting-edge techniques, and a commitment to quality, 
            we’re dedicated to helping you achieve radiant skin.
          </p>

          <ul className="space-y-4 mb-8">
            {[
              'Experienced skincare specialists',
              'Personalized treatment plans',
              'Safe, effective products',
              'Exceptional client care',
            ].map((item, index) => (
              <li key={index} className="flex items-center text-[#522e2e]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-[#f18c6e] mr-2 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L9 13.414l4.707-4.707z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="bg-[#f18c6e] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5h2l3.6 7.59a1 1 0 00.83.41H17a1 1 0 000-2H9.42l-.28-.54L8.1 9h8.45a1 1 0 100-2H7l-.94-2H3z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 13v2a4 4 0 01-8 0v-2"
                />
              </svg>
            </div>
            <span className="text-xl font-semibold text-[#522e2e]">
              +(123) 456-7890
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustGlisten;