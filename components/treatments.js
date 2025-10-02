import React from 'react';

const SignatureTreatments = () => {
  return (
    <section className="bg-[#4e2b2b] py-16 px-4 text-center text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-[#f39c6b]">
          Our signature treatments
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Treatment 1 */}
          <div>
            <img
              src="face-treatment.jpg"
              alt="Face treatments"
              className="w-full h-80 object-cover rounded-[50px]"
            />
            <h3 className="mt-4 text-xl font-semibold">Face treatments</h3>
            <a href="#" className="text-[#f39c6b] inline-flex items-center mt-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
              Explore now
            </a>
          </div>

          {/* Treatment 2 */}
          <div>
            <img
              src="hydration-therapy.jpg"
              alt="Hydration therapy"
              className="w-full h-80 object-cover rounded-[50px]"
            />
            <h3 className="mt-4 text-xl font-semibold">Hydration therapy</h3>
            <a href="#" className="text-[#f39c6b] inline-flex items-center mt-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
              Explore now
            </a>
          </div>

          {/* Treatment 3 */}
          <div>
            <img
              src="acne-solutions.jpg"
              alt="Acne solutions"
              className="w-full h-80 object-cover rounded-[50px]"
            />
            <h3 className="mt-4 text-xl font-semibold">Acne solutions</h3>
            <a href="#" className="text-[#f39c6b] inline-flex items-center mt-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
              Explore now
            </a>
          </div>
        </div>

        <div className="text-[#f39c6b] text-lg font-semibold mb-2">
          Care
        </div>
        <p className="text-[#f3e7e7] max-w-3xl mx-auto">
          Discover treatments tailored to your skin’s unique needs, from hydration therapies to anti-aging solutions.{' '}
          <a href="#" className="underline">View all services.</a>
        </p>
      </div>
    </section>
  );
};

export default SignatureTreatments;
