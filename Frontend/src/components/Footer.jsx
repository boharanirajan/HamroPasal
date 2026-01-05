import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRegArrowAltCircleRight
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 border-t border-gray-300 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Branding Section */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <span className="bg-amber-500 text-white px-2 py-1 rounded mr-2">HP</span>
            HamroPasal
          </h1>
          <p className="text-sm leading-relaxed text-gray-600">
            Nepal's premier online marketplace offering a seamless shopping experience 
            for electronics, fashion, groceries, and personal care products with 
            fast delivery and secure payments.
          </p>
          
          
        </div>

        {/* Quick Navigation Links */}
        <div className="lg:pl-8">
          <h2 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-300">Quick Links</h2>
          <ul className="space-y-3">
            {[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: "About Us", href: "/about" },
              { label: "Contact Us", href: "/contact" },
            ].map((item) => (
              <li key={item.label}>
                <a 
                  href={item.href} 
                  className="flex items-center text-gray-600 hover:text-amber-600 transition-colors group"
                >
                  <FaRegArrowAltCircleRight className="mr-2 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-300">Contact Info</h2>
          <ul className="space-y-4">
            {[
              { icon: <FaPhoneAlt />, text: "+977-9847119089" },
              { icon: <FaEnvelope />, text: "support@hamropasal.com" },
              { icon: <FaMapMarkerAlt />, text: "Attariya, Kailali, Nepal" },
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-amber-500 mt-1 mr-3">{item.icon}</span>
                <span className="text-gray-600">{item.text}</span>
              </li>
            ))}
          </ul>
          
          
        </div>

        {/* Social Media Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-300">Connect With Us</h2>
          <div className="flex gap-4 mb-6">
            {[
              { platform: "Facebook", icon: <FaFacebookF />, color: "hover:text-blue-600" },
              { platform: "Instagram", icon: <FaInstagram />, color: "hover:text-pink-500" },
              { platform: "LinkedIn", icon: <FaLinkedin />, color: "hover:text-blue-700" },
              { platform: "GitHub", icon: <FaGithub />, color: "hover:text-gray-900" },
            ].map((social) => (
              <a
                key={social.platform}
                href={`https://${social.platform.toLowerCase()}.com/hamropasal`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${social.platform} page`}
                className={`bg-white p-3 rounded-full shadow-sm text-gray-600 ${social.color} transition-all hover:shadow-md`}
              >
                {social.icon}
              </a>
            ))}
          </div>
          
          <div className="mt-4">
            <h3 className="font-medium text-gray-700 mb-2">Payment Methods</h3>
            <div className="flex gap-2 flex-wrap">
             
                <span 
                
                  className="bg-white px-3 py-1 text-xs rounded border border-gray-200 text-gray-600"
                >
                  Khalti
                </span>
          
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Footer */}
      <div className="text-center mt-12 pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          © {currentYear} HamroPasal. All rights reserved. 
          <span className="block md:inline mt-1 md:mt-0 md:ml-2">
            Designed and developed by Nirajan Bohara
          </span>
        </div>
        <div className="flex justify-center gap-4 mt-2 text-xs">
          <a href="#" className="hover:text-amber-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-amber-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
