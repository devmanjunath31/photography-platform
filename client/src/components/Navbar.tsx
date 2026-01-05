
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import logo from "../assets/images/ARK.png";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsOpen(false);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${isScrolled
          ? "bg-black bg-opacity-80 shadow-md"
          : "bg-black bg-opacity-80 shadow-md"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        {/* Logo Section */}
        <Link to="/" onClick={closeMobileMenu}>
          <img
            src={logo}
            alt="Kiran Ark Logo"
            className="w-28 h-16 sm:w-28 sm:h-18 hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Desktop Menu */}
        {/* <ul className="hidden md:flex space-x-8 font-semibold">
          {[
            { href: "#home", label: "Home" },
            { href: "#about", label: "About Us" },
            { href: "#explore", label: "Work" },
            { href: "#services", label: "Portfolio" },
            { href: "#register", label: "Contact Us" },
          ].map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="text-white hover:text-yellow-400 transition-colors duration-300 underline-animation relative"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul> */}

        <ul className="hidden md:flex space-x-8 font-extrabold text-yellow-400">
          {[
            { href: "#home", label: "Home" },
            { href: "#about", label: "About Us" },
            { href: "#explore", label: "Work" },
            { href: "#services", label: "Portfolio" },
            { href: "#register", label: "Contact Us" },
          ].map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="text-white hover:text-yellow-400 transition-colors duration-300 underline-animation relative"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>


        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-3xl text-white">
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: "0%" }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.5 }}
          className="fixed inset-0 bg-black bg-opacity-90 text-white z-40 flex flex-col items-center justify-center"
        >
          <button
            className="absolute top-6 right-6 text-3xl"
            onClick={closeMobileMenu}
          >
            ✖
          </button>
          <ul className="flex flex-col items-center space-y-6 font-semibold text-lg">
            {[
              { href: "#home", label: "Home" },
              { href: "#about", label: "About Us" },
              { href: "#explore", label: "Work" },
              { href: "#services", label: "Portfolio" },
              { href: "#register", label: "Contact Us" },
            ].map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="text-white hover:text-yellow-400 transition-colors duration-300 underline-animation relative"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
