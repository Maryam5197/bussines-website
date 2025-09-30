import React from "react";

const Services: React.FC = () => {
  const services = [
    { title: "Web Development", desc: "Modern and responsive websites tailored for your business." },
    { title: "Digital Marketing", desc: "Boost your online presence with our marketing strategies." },
    { title: "SEO Optimization", desc: "Rank higher on search engines and attract more customers." },
  ];

  return (
    <section className="py-16 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-600">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
