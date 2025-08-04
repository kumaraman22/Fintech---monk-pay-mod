import React from 'react';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto bg-cover bg-center rounded-3xl px-6 py-14 sm:px-10 text-center relative overflow-hidden shadow-xl"
        style={{ backgroundImage: `url('./src/assets/CTA.png')` }}
      >
        <div className="absolute inset-0 bg-black/40 rounded-3xl" />

        <div className="relative z-10">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold font-sans mb-4">
            Ready to experience seamless<br />secure payments globally
          </h2>
          <p className="text-gray-200 max-w-2xl mx-auto font-sans mb-6">
            Ready for hassle-free, secure payments anywhere in the world? Start using Monks Pay today! It's fast, free, and focused on keeping your transactions secure!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 text-white px-6 py-3 rounded-xl font-medium font-sans">
              Download the App
            </button>
            <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-medium font-sans hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
