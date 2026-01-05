import React, { useEffect, Suspense, lazy } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { fetchImages } from "../store/slice/imageSlice";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Lazy load heavy components
const ImageGrid = lazy(() => import("./ImageGrid"));

const ImageGallery: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { images, loading, error } = useSelector(
    (state: RootState) => state.images
  );
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchImages());
  }, [dispatch]);


  const handleRedirect = () => {
    navigate('/');
    setTimeout(() => {
      window.location.hash = '#register';
    }, 100);
  };


  return (
    <AnimatePresence>
      <motion.div
        key="image-gallery"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col"
      >
        {/* Main Section */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-screen-xl mx-auto px-4 md:px-8 py-12 md:py-16">
          
          {/* Left Section - Hero Text */}
          <div className="flex-1 relative mb-12 md:mb-0 md:pr-12">
            {/* Social Media Icons */}
            <div className="flex md:absolute left-0 top-0 md:top-1/3 md:transform md:-translate-y-1/2 space-x-4 md:space-x-0 md:space-y-6 md:flex-col">
              {['facebook-f', 'instagram', 'twitter', 'linkedin-in'].map((icon, index) => (
                <motion.a
                  key={icon}
                  href="#"
                  target="_blank"
                  className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-yellow-400 text-white hover:text-black transition-all duration-300"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 * index }}
                >
                  <i className={`fab fa-${icon} text-sm md:text-xl`}></i>
                </motion.a>
              ))}
            </div>

            {/* Hero Text */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-wide mb-6 text-white drop-shadow-lg text-center md:text-left"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Capture Life's <br />
              <span className="text-yellow-400">Beautiful Moments</span>
            </motion.h1>

            <motion.p
              className="text-base md:text-lg lg:text-xl text-gray-400 mb-6 md:mb-8 text-center md:text-left"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              I’m a professional photographer passionate about turning your special
              moments into timeless art. From portraits to events, my lens tells
              your unique story.
            </motion.p>

            <motion.button
              className="w-full md:w-auto px-6 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 hover:shadow-xl transition-transform transform hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              onClick={handleRedirect}
            >
              Book a Session
            </motion.button>
          </div>

          {/* Right Section - Image Grid */}
          <Suspense fallback={<div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 px-4 md:px-8">Loading...</div>}>
            <ImageGrid images={images} loading={loading} error={error} />
          </Suspense>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImageGallery;
