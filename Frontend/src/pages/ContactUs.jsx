import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import Summaryapi from '../common';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(Summaryapi.UserQueries.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      toast.success("Message sent successfully!");
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitSuccess(true);
    } catch (error) {
      toast.error(`Error: ${error.message}`);
      console.error("Form Submit Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <ToastContainer position="top-center" autoClose={4000} />
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Get in Touch</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We’d love to hear from you! Whether you have questions, feedback, or need support, 
          fill out the form below and the HamroPasal team will get back to you as soon as possible.
        </p>
      </div>

      {/* FORM + INFO SECTION */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Left: Form */}
        <div className="w-full lg:w-7/12 p-8 md:p-12">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Send us a message</h2>
            <div className="w-20 h-1 bg-purple-600 rounded-full"></div>
          </div>

          {submitSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div className="ml-3">
                  <h3 className="text-lg font-medium text-green-800">Message Sent Successfully!</h3>
                  
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="abc@example.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input type="text" id="subject" name="subject" required value={formData.subject} onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="How can we help?"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
              <textarea id="message" name="message" rows="5" required value={formData.message} onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="Tell us about your queries..."
              ></textarea>
            </div>

            <button type="submit" disabled={isSubmitting}
              className={`w-full flex items-center justify-center px-6 py-3.5 text-base font-medium rounded-lg text-white ${
                isSubmitting ? 'bg-purple-400' : 'bg-purple-600 hover:bg-purple-700'
              } transition-all duration-300 shadow-lg transform hover:-translate-y-1`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane className="mr-2" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="w-full lg:w-5/12 bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-8 md:p-12">
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-2">Contact Information</h2>
            <div className="w-20 h-1 bg-purple-300 rounded-full"></div>
          </div>

          <div className="space-y-8 mb-12">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-purple-500 p-3 rounded-lg">
                <FaMapMarkerAlt className="text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Our Office</h3>
                <p className="text-purple-100 mt-1">Mahendranagar road, Attariya, Kailali</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-purple-500 p-3 rounded-lg">
                <FaPhone className="text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Phone</h3>
                <p className="text-purple-100 mt-1">+977 9847119089</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-purple-500 p-3 rounded-lg">
                <FaEnvelope className="text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-purple-100 mt-1">hello@hamropasal.com<br />support@hamropasal.com</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://x.com/" className="bg-purple-500 hover:bg-purple-400 rounded-full p-2"><FaTwitter /></a>
              <a href="https://facebook.com/" className="bg-purple-500 hover:bg-purple-400 rounded-full p-2"><FaFacebook /></a>
              <a href="https://instagram.com/" className="bg-purple-500 hover:bg-purple-400 rounded-full p-2"><FaInstagram /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Our Location</h2>
          <p className="text-gray-600 mt-2">Visit our Attariya office during business hours.</p>
        </div>
        <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-xl border">
          <iframe
            title="Attariya Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111881.06411631218!2d80.49913816042086!3d28.80063172090795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a191573b4e00db%3A0x4b86058d676dd6c6!2sAttariya%2010900!5e0!3m2!1sen!2snp!4v1754395345865!5m2!1sen!2snp"
            width="100%"
            height="100%"
            loading="lazy"
            className="border-0 w-full h-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
