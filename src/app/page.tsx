import React from "react";

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-center py-24">
        <h1 className="text-5xl font-extrabold mb-6">Welcome to BizPro</h1>
        <p className="text-xl max-w-2xl mx-auto mb-8">
          We provide modern business solutions, web development, and marketing
          strategies to help your company grow and succeed in today’s digital world.
        </p>
        <a
          href="#contact"
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Get Started
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-100">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Web Development
            </h3>
            <p className="text-gray-600">
              Build modern, fast, and responsive websites tailored for your
              business needs.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Digital Marketing
            </h3>
            <p className="text-gray-600">
              Boost your online presence with our marketing strategies and SEO
              services.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Business Consulting
            </h3>
            <p className="text-gray-600">
              Get professional advice and insights to grow and scale your
              business successfully.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">About Us</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          At BizPro, we are passionate about helping businesses grow in the
          digital world. With expertise in web development, digital marketing,
          and consulting, we deliver innovative solutions that drive results.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-6 max-w-4xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h2>
        <p className="text-lg text-gray-600 mb-8">
          Have questions or want to work with us? Fill out the form below.
        </p>

        <form className="bg-white shadow-lg p-8 rounded-lg text-left">
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
              rows={5}
              placeholder="Write your message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
};

export default Home;
