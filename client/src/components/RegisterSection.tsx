

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaComment, FaMapMarkerAlt } from 'react-icons/fa';
import { fetchServices, sendRegistration, clearRegistrationStatus } from '../store/slice/registerSlice';
import { RootState, AppDispatch } from '../store/store';

const RegisterSection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { services, isLoading, error, registrationStatus } = useSelector(
    (state: RootState) => state.register
  );

  const initialFormData = {
    fullName: '',
    email: '',
    message: '',
    service: '',
  };
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(sendRegistration(formData));
  };

  const locations = [
    { name: "Chikkamagalur", url: "https://www.google.com/maps/search/?api=1&query=Chikkamagalur" },
    { name: "Mangalore", url: "https://www.google.com/maps/search/?api=1&query=Mangalore" },
    { name: "Kundapura", url: "https://www.google.com/maps/search/?api=1&query=Kundapura" },
  ];

  return (
    <section id="register" className="py-8 bg-black text-white">
      <div className="container mx-auto px-6">
        {/* Title Section */}
        <motion.h2
          className="text-4xl font-extrabold mb-10 text-left text-yellow-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Get in Touch
        </motion.h2>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info Section */}
          <div className="space-y-8">
            <motion.div
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 shadow-lg rounded-lg"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-semibold mb-4 text-yellow-400">Our Contact Info</h3>
              <p className="text-gray-300 mb-2">
                <strong>Address:</strong> No 193 Lakshmi nivas,  nyatappa layout, arakere , Bannerghatta Road, Bangalore - 560076
              </p>
              <p className="text-gray-300 mb-2"><strong>Place:</strong> Bangalore</p>
              <p className="text-gray-300 mb-2"><strong>Working Hours:</strong> Mon-Fri, 9 AM - 5 PM</p>
              <p className="text-gray-300 mb-2"><strong>State:</strong> Karnataka</p>
              <p className="text-gray-300 mb-2"><strong>Contact Number:</strong> +91 81053 07229</p>

              {/* Branch Locations */}
              <h4 className="text-xl font-semibold text-yellow-400 mt-6">Other Branches</h4>
              <div className="flex flex-col sm:flex-row sm:space-x-2">
                {locations.map((location, index) => (
                  <a
                    key={index}
                    href={location.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-yellow-400 hover:underline mt-2"
                  >
                    <FaMapMarkerAlt className="mr-2" />
                    {location.name}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Google Maps Embed */}
            <motion.div
              className="relative h-44 border border-gray-700 rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3889.355025350382!2d77.59968567507501!3d12.884877887422562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDUzJzA1LjYiTiA3N8KwMzYnMDguMSJF!5e0!3m2!1sen!2sin!4v1734150932684!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </motion.div>
          </div>

          {/* Registration Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 shadow-lg rounded-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-yellow-400">Contact Us</h3>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            {registrationStatus && (
              <p className="text-green-500 mb-4">{registrationStatus}</p>
            )}

            {/* Form Fields */}
            <div className="relative mb-4">
              <FaUser className="absolute left-3 top-3 text-yellow-400" />
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-3 pl-10 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
              />
            </div>
            <div className="relative mb-4">
              <FaEnvelope className="absolute left-3 top-3 text-yellow-400" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 pl-10 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
              />
            </div>
            <div className="relative mb-4">
              <FaComment className="absolute left-3 top-3 text-yellow-400" />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 pl-10 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
              />
            </div>
            <div className="relative mb-4">
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300"
              >
                <option value="" disabled>Select Service</option>
                {services.map((service) => (
                  <option key={service._id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default RegisterSection;