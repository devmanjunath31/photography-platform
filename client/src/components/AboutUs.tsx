
import React from "react";
import { motion } from "framer-motion";
import { FaCoffee, FaPhone, FaEnvelope } from "react-icons/fa";

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-extrabold text-yellow-400 mb-8 text-left">
          Our Story
        </h2>

        {/* Main Content */}
        <div className="lg:flex lg:space-x-12">
          {/* Left Section: Story */}
          <motion.div
            className="lg:w-2/3 bg-gradient-to-br from-gray-800 to-gray-900 shadow-xl rounded-lg p-8 mb-8 lg:mb-0 hover:shadow-2xl transform transition-all duration-300 hover:scale-105"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg leading-relaxed mb-6 text-gray-100 italic">
              What’s special about us? We’re more than just premium photographers. 
              We cherish every moment we capture, treating every event as if it were our own. 
              Our approach is personal, passionate, and tailored to your story.
            </p>
            <p className="text-lg leading-relaxed text-gray-400 italic">
              Each photo isn’t just a shot; it’s a memory frozen in time. Whether it’s a wedding, a portrait, or a fleeting candid moment, 
              we bring artistry and emotion to every click. Let’s create something unforgettable together.
            </p>
          </motion.div>

          {/* Right Section: Contact & Coffee Invitation */}
          <motion.div
            className="lg:w-1/3 flex flex-col space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Contact Card */}
            <div className="bg-gray-800 text-gray-200 p-6 rounded-lg shadow-lg hover:bg-gray-700 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Contact Us</h3>
              <p className="mb-2 flex items-center">
                <FaPhone className="inline mr-2 text-yellow-400" />
                +91 81053 07229
              </p>
              <p className="flex items-center">
                <FaEnvelope className="inline mr-2 text-yellow-400" />
                contact@kiranarkphotography.com
              </p>
            </div>

            {/* Coffee Invitation Card */}
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center">
              <FaCoffee className="text-4xl mr-4" />
              <div>
                <h4 className="text-xl font-semibold mb-2">Coffee & Stories</h4>
                <p>
                  Let’s chat over a coffee! We’d love to hear your story and bring your vision to life with our lens.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Additional Styling */}
      <style>
        {`
          @media (max-width: 768px) {
            .lg\\:space-x-12 {
              margin-left: 0;
              margin-right: 0;
            }
            .lg\\:w-2\\/3 {
              width: 100%;
              margin-bottom: 16px; /* Spacing for mobile view */
            }
            .lg\\:w-1\\/3 {
              width: 100%;
            }
          }
        `}
      </style>
    </section>
  );
};

export default AboutUs;