

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import videoFile from "../assets/video/ARK intro.webm";

const Homepage: React.FC = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const video = videoRef.current;
          if (video) {
            video.load(); // Starts loading the video
            observer.disconnect(); // Stop observing once loaded
          }
        }
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) observer.observe(videoRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="relative h-screen text-white overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        id="background-video"
        autoPlay
        loop
        muted
        preload="metadata"
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
          videoLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={videoFile} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black"></div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-end items-center text-center px-6">
        {/* Main Title */}
        {/* <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl lg:text-7xl font-extrabold mb-6 text-yellow-400"
        >
          Welcome to ARK Studio
        </motion.h1> */}

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg lg:text-2xl mb-6 text-gray-300"
        >
          Capturing Moments, Crafting Memories
        </motion.p>

        {/* Divider Line */}
        <motion.hr
          initial={{ width: 0 }}
          animate={{ width: "70%" }}
          transition={{ duration: 1, delay: 0.6 }}
          className="border-t-2 border-yellow-400 my-6"
        />

        {/* Explore Button */}
        <motion.button
          onClick={() =>
            document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
          }
          whileHover={{ scale: 1.1, backgroundColor: "#FFD700", color: "#000" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="bg-yellow-400 text-black px-10 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          Explore Our Work
        </motion.button>
      </div>

      {/* Scroll Down Indicator */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 w-full flex justify-center"
      >
        <div className="flex flex-col items-center text-gray-300">
          <p className="text-sm mb-2">Scroll Down</p>
          <div className="animate-bounce w-6 h-6 border-b-2 border-l-2 border-gray-300 rotate-45"></div>
        </div>
      </motion.div> */}
    </section>
  );
};

export default Homepage;