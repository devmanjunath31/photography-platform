
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchServices } from "../store/slice/servicesSlice";
import { RootState, AppDispatch } from "../store/store";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

// Skeleton loader component
const SkeletonLoader = React.memo(() => (
  <div className="w-full h-48 bg-gray-800 animate-pulse mb-4 rounded-lg"></div>
));

// Carousel settings
const carouselSettings = {
  infinite: true,
  speed: 1200,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
  dots: true,
};

const ServiceSection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { services, loading } = useSelector((state: RootState) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  // State to manage image loading
  const [loadedImages, setLoadedImages] = useState<{ [key: number]: boolean }>({});

  const handleImageLoad = (index: number) => {
    setLoadedImages((prevState) => ({ ...prevState, [index]: true }));
  };

  return (
    <section id="services" className="py-12 bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Section Title and Description */}
        <div className="mb-8 text-left">
          <h2 className="text-4xl font-extrabold text-yellow-400 mb-4">
            Our Stunning Portfolios
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            At <span className="text-yellow-400 font-bold">Kiran Ark Photography</span>, we provide a wide range of professional photography services designed to capture your most treasured moments. From weddings and portraits to candid shoots and scenic landscapes, we aim to bring every vision to life with precision and artistry. Explore the services we offer below!
          </p>
        </div>

        {/* Grid of Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, idx) => <SkeletonLoader key={idx} />)
          ) : (
            services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg text-center shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-gold group"
              >
                {/* Image Carousel */}
                <div className="w-full h-48 overflow-hidden rounded-t-lg relative">
                  <Slider {...carouselSettings}>
                    {service.images.map((image, imgIndex) => (
                      <div key={imgIndex}>
                        <img
                          src={image}
                          alt={`Portfolio Image ${imgIndex + 1}`}
                          className={`w-full h-full object-cover transition-opacity duration-500 ease-in-out ${loadedImages[imgIndex] ? "opacity-100" : "opacity-0"
                            }`}
                          loading="lazy"
                          onLoad={() => handleImageLoad(imgIndex)}
                          style={{
                            filter: loadedImages[imgIndex] ? "none" : "blur(10px)",
                          }}
                        />
                      </div>
                    ))}
                  </Slider>
                </div>

                {/* Service Info */}
                <div className="flex flex-col justify-between px-4 py-3 bg-gray-800 rounded-b-lg">
                  <h4 className="text-lg font-bold mb-2 text-yellow-400 group-hover:text-yellow-500">
                    {service.title}
                  </h4>
                  <Link
                    to={`/service/${service.title}/${service._id}`}
                    className="inline-block bg-yellow-400 text-black font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300"
                  >
                    View More
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-center mt-12">
          <Link
            to="/other-service"
            className="relative inline-block text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-300 hover:scale-110"
          >
            View All Services
            <span
              className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 scale-x-0 origin-left transition-transform duration-300 hover:scale-x-100"
            ></span>
          </Link>
        </div>
      </div>

      {/* Golden Glow Hover Effect */}
      <style>
        {`
          .hover\\:shadow-gold:hover {
            box-shadow: 0px 4px 15px 5px rgba(255, 215, 0, 0.75);
          }
        `}
      </style>
    </section>
  );
};

export default React.memo(ServiceSection);