import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-center py-20">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        Welcome to BizPro
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
        Your trusted partner for business solutions, digital growth, and
        professional success.
      </p>
      <a
        href="/contact"
        className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Contact Us
      </a>
    </section>
  );
};

export default Hero;
