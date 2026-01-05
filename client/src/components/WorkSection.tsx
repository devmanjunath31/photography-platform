
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { fetchImages } from "../store/slice/imageSlice";
import Slider from "react-slick";
import Modal from "./Modal";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const WorkSection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { images, loading, error } = useSelector((state: RootState) => state.images);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (images.length === 0) {
      dispatch(fetchImages());
    }
  }, [dispatch, images.length]);

  const handleImageClick = (src: string) => {
    setSelectedImage(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Slider settings
  const sliderSettings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <div className="next-arrow text-yellow-400 text-3xl">→</div>,
    prevArrow: <div className="prev-arrow text-yellow-400 text-3xl">←</div>,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, centerMode: true } },
      { breakpoint: 768, settings: { slidesToShow: 1, centerMode: false } },
    ],
  };

  return (
    <section id="explore" className="relative py-12 bg-black text-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Side Content */}
          <motion.div
            className="flex flex-col justify-center text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-yellow-400 mb-6">
              Kiran Ark
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
              At <span className="text-yellow-400 font-bold">Kiran Ark Photography</span>, we specialize in capturing the
              magic of your moments. From timeless wedding photography to breathtaking landscapes and soulful portraits, we are dedicated to preserving your cherished memories through the lens of creativity.
            </p>
            <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
              Our studio, based in <span className="text-yellow-400 font-bold">India</span>, blends modern artistry with traditional storytelling. Let us tell your story in the most captivating way.
            </p>
            <motion.button
              className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition duration-300 w-full md:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/image-gallary")}
            >
              Explore Our Portfolio
            </motion.button>
          </motion.div>

          {/* Right Side Slider */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {loading ? (
              <div className="text-center text-gray-400">Loading...</div>
            ) : error ? (
              <div className="text-center text-red-500">{error}</div>
            ) : (
              <Slider {...sliderSettings}>
                {images.map((src, index) => (
                  <motion.div
                    key={index}
                    className="px-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg">
                      {/* Image */}
                      <img
                        src={src}
                        alt={`Image ${index + 1}`}
                        className="w-full h-48 md:h-72 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                        onClick={() => handleImageClick(src)}
                        loading="lazy"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <p className="text-lg text-yellow-400 font-semibold">
                          View Image
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </Slider>
            )}
          </motion.div>
        </div>
      </div>

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('path/to/your/background-image.jpg')`,
          filter: "brightness(0.6)",
        }}
      ></div>

      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          imageSrc={selectedImage || ""}
        />
      )}
    </section>
  );
};

export default WorkSection;