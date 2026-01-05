import React from 'react';
import mission from '../assests/mission.jpg';
import team from '../assests/team.jpg';

const AboutUs = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About HamroPasal</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We are a passionate team dedicated to bringing the best online shopping experience to Nepal.
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <img
          src={mission}
          alt="Our Mission"
          className="rounded-2xl shadow-lg w-full h-[400px] md:h-[500px] object-cover"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            At HamroPasal, our mission is to make online shopping accessible, affordable, and enjoyable
            for everyone in Nepal. We strive to connect local vendors with a broader market while
            ensuring customers get quality products with fast delivery and excellent service.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We envision a future where every Nepali citizen, no matter their location, can enjoy seamless
            e-commerce benefits and support local businesses through technology.
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Founded in 2025, HamroPasal started with a small team in Attariya aiming to simplify online
            retail in Nepal. What began as a local initiative is now growing into a nationwide platform
            supporting small businesses, artisans, and big brands alike.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Over the years, we've empowered vendors, introduced digital payments, ensured reliable
            delivery, and built trust among customers. Our journey is fueled by innovation and
            community-driven growth.
          </p>
        </div>
        <img
          src={team}
          alt="Our Team"
          className="rounded-2xl shadow-lg w-full h-[400px] md:h-[500px] object-cover"
        />
      </div>

      {/* Highlights / Stats */}
      <div className="bg-purple-50 rounded-2xl py-12 px-6 mb-20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-4xl font-bold text-purple-600">5000+</h3>
            <p className="text-gray-700 mt-2">Products Available</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-purple-600">20K+</h3>
            <p className="text-gray-700 mt-2">Happy Customers</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-purple-600">24/7</h3>
            <p className="text-gray-700 mt-2">Customer Support</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Want to Know More?</h2>
        <p className="text-lg text-gray-600 mb-6">
          We’re here to help. Visit our Contact page to get in touch with our team.
        </p>
        <a
          href="/contact"
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold py-3 px-6 rounded-xl transition duration-300 shadow-md"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default AboutUs;
