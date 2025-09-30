import React from "react";

const ServicesPage: React.FC = () => {
  const services = [
    {
      title: "Web Development",
      desc: "We build fast, modern, and responsive websites for your business.",
    },
    {
      title: "Digital Marketing",
      desc: "Increase your brand visibility with SEO and social media marketing.",
    },
    {
      title: "Business Consulting",
      desc: "Strategic insights to help your company achieve sustainable growth.",
    },
  ];

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 mb-10">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold mb-3">{service.title}</h2>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesPage;
