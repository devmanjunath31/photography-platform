import React, { useEffect } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { fetchOtherServices } from '../store/slice/otherServicesSlice';
import { RootState, AppDispatch } from '../store/store';
import { motion } from 'framer-motion';

// Skeleton loader component
const SkeletonLoader = React.memo(() => (
  <div className="w-full h-56 bg-gradient-to-r from-gray-800 to-gray-900 animate-pulse mb-6 rounded-lg"></div>
));

const OtherServices: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { services, loading } = useSelector((state: RootState) => state.otherServices);
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate('/');
    setTimeout(() => {
      window.location.hash = '#register';
    }, 100);
  };

  useEffect(() => {
    dispatch(fetchOtherServices());
  }, [dispatch]);

  return (
    <section id="other-services" className="relative bg-gradient-to-br from-black via-gray-900 to-black min-h-screen py-20 overflow-hidden">
      
      {/* Floating Bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, index) => (
          <div 
            key={index} 
            className={`absolute bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full opacity-30 blur-xl animate-float-bubble-${index % 5} mix-blend-screen`}
            style={{
              width: `${Math.random() * 80 + 30}px`,
              height: `${Math.random() * 80 + 30}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="text-center mb-10"
        >
          <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-6 drop-shadow-lg">
            Services Offered
          </h2>
          <p className="text-lg text-gray-300">
            Discover our wide range of photography services designed to capture every special moment in your life.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {loading ? (
            Array.from({ length: 6 }).map((_, idx) => <SkeletonLoader key={idx} />)
          ) : (
            services.map((service, index) => (
              <motion.div 
                key={service._id} 
                initial={{ opacity: 0, y: 50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden transform transition-all hover:scale-105 hover:shadow-gold"
              >
                <div className="p-6 text-white relative flex flex-col h-full">
                  
                  {/* Carousel for Images */}
                  <div className="w-full h-56 overflow-hidden rounded-lg mb-4 relative">
                    <Slider
                      dots={true}
                      infinite={true}
                      speed={600}
                      slidesToShow={1}
                      slidesToScroll={1}
                      autoplay={true}
                      autoplaySpeed={4000}
                    >
                      {service.files.map((file) => (
                        <motion.div
                          key={file._id}
                          initial={{ scale: 0.9 }} 
                          animate={{ scale: 1 }} 
                          transition={{ duration: 0.5 }}
                        >
                          {file.url.endsWith('.mp4') || file.url.endsWith('.mov') ? (
                            <video 
                              src={file.url} 
                              controls 
                              className="w-full h-56 object-cover rounded-lg transition-transform duration-500 hover:scale-110"
                            />
                          ) : (
                            <img 
                              src={file.url} 
                              alt={service.name} 
                              className="w-full h-56 object-cover rounded-lg transition-transform duration-500 hover:scale-110"
                            />
                          )}
                        </motion.div>
                      ))}
                    </Slider>
                  </div>

                  <h3 className="text-2xl font-bold text-yellow-400 mb-1">
                    {service.name}
                  </h3>
                  <p className="text-gray-300 text-base mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleRedirect}
                    className="mt-auto bg-yellow-400 text-black font-bold py-3 px-6 rounded-full shadow-lg hover:bg-yellow-300 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <style>
        {`
          .hover\\:shadow-gold:hover {
            box-shadow: 0px 4px 15px 5px rgba(255, 215, 0, 0.75);
          }

          @keyframes float-bubble-0 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-40px) translateX(20px); }
            100% { transform: translateY(0) translateX(0); }
          }
          
          @keyframes float-bubble-1 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-60px) translateX(-30px); }
            100% { transform: translateY(0) translateX(0); }
          }
          
          @keyframes float-bubble-2 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(20px) translateX(-20px); }
            100% { transform: translateY(0) translateX(0); }
          }

          @keyframes float-bubble-3 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(40px) translateX(40px); }
            100% { transform: translateY(0) translateX(0); }
          }

          @keyframes float-bubble-4 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-30px) translateX(-10px); }
            100% { transform: translateY(0) translateX(0); }
          }

          .animate-float-bubble-0 { animation: float-bubble-0 8s infinite; }
          .animate-float-bubble-1 { animation: float-bubble-1 6s infinite; }
          .animate-float-bubble-2 { animation: float-bubble-2 10s infinite; }
          .animate-float-bubble-3 { animation: float-bubble-3 12s infinite; }
          .animate-float-bubble-4 { animation: float-bubble-4 15s infinite; }
        `}
      </style>
    </section>
  );
};

export default OtherServices;
