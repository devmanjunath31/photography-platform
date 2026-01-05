
import React from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import footerTopImage from "../assets/images/footer.jpg";

const Footer: React.FC = () => {
  return (
    <footer
      id="footer"
      className="relative bg-black text-white py-12"
      style={{
        backgroundImage: `url(${footerTopImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-80"></div>

      {/* Content */}
      <div className="relative container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="p-4">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">About Us</h3>
            <p className="text-gray-300 leading-relaxed">
              We capture moments that tell stories. Our mission is to deliver exceptional photography services that reflect the beauty of life’s fleeting moments.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="p-4">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div className="p-4">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Follow Us</h3>
            <div className="flex space-x-6">
              <a
                href="https://www.facebook.com/kiran.17.07/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-blue-600 transition duration-300 ease-in-out"
              >
                <FaFacebookF className="text-3xl" />
              </a>
              <a
                href="https://www.instagram.com/kiranarkphotography/profilecard/?igsh=MWxhdnk4MGxxYmR3dA=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-pink-500 transition duration-300 ease-in-out"
              >
                <FaInstagram className="text-3xl" />
              </a>
              <a
                href="https://wa.me/+918105307229"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition duration-300 ease-in-out"
              >
                <FaWhatsapp className="text-3xl" />
              </a>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="p-4">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Contact Info</h3>
            <p className="text-gray-300 mb-2">
              <strong>Address:</strong> Bangalore, Karnataka
            </p>
            <p className="text-gray-300 mb-2">
              <strong>Phone:</strong> +91 81053 07229
            </p>
            <a
              href="mailto:contact@kiranarkphotography.com"
              className="text-gray-300 hover:underline"
            >
              <p>
                <strong>Email:</strong> contact@kiranarkphotography.com
              </p>
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-6">
          <p className="text-gray-400 text-center mb-4">
            &copy; {new Date().getFullYear()} ARK STUDIO. All rights reserved.
          </p>
          <p className="text-center">
            <a
              href="#home"
              className="text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out"
            >
              Back to top
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
