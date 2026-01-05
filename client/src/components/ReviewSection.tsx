import React, { Suspense, lazy, useEffect, useState } from "react";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = lazy(() => import("react-slick"));


const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 transform -translate-y-1/2 z-10 cursor-pointer custom-next-arrow text-blue-500 hover:text-blue-700"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="w-10 h-10"
      viewBox="0 0 24 24"
    >
      <path d="M12.293 17.293l1.414 1.414L19.414 13l-5.707-5.707-1.414 1.414L16.586 13z" />
    </svg>
  </div>
);

const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 transform -translate-y-1/2 z-10 cursor-pointer custom-prev-arrow text-blue-500 hover:text-blue-700"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="w-10 h-10"
      viewBox="0 0 24 24"
    >
      <path d="M11.707 6.707L10.293 5.293 4.586 11l5.707 5.707 1.414-1.414L7.414 11z" />
    </svg>
  </div>
);


const settings = {
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    { breakpoint: 640, settings: { slidesToShow: 1 } }, // Mobile: 1 slide
    { breakpoint: 768, settings: { slidesToShow: 2 } }, // Tablet: 2 slides
    { breakpoint: 1024, settings: { slidesToShow: 3 } }, // Desktop: 3 slides
  ],
};


const ReviewCard: React.FC<{ review: any }> = React.memo(({ review }) => (
  <div className="px-4 py-2">
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black p-6 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex items-center justify-between h-60 space-x-4">
        {/* User Image */}
        <img
          src={review.images[0]}
          alt={review.name}
          className="w-20 h-20 rounded-full border-4 border-gray-700 shadow-lg transition-transform duration-200 hover:scale-110"
          loading="lazy"
        />

        {/* Review Content */}
        <div className="flex-1 text-left">
          <p className="text-lg mb-4 text-gray-300 italic font-medium leading-relaxed">
            <span className="text-blue-500">{`"`}</span>
            {review.opinion}
            <span className="text-blue-500">{`"`}</span>
          </p>
          <h4 className="text-xl font-semibold text-gray-200">{review.name}</h4>
        </div>
      </div>
    </div>
  </div>
));

const SkeletonLoader: React.FC = () => (
  <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-xl shadow-lg animate-pulse">
    <div className="flex items-center justify-between h-60">
      <div className="flex-1 text-left space-y-4">
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-700 rounded"></div>
      </div>
      <div className="w-16 h-16 rounded-full bg-gray-700"></div>
    </div>
  </div>
);

const ReviewSection: React.FC = () => {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get("https://arkapi.fun/api/v1/get-opinion");
        if (response.data.status) {
          setReviews(response.data.data.opinion);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <section id="review" className="py-2">
      <div className="container mx-auto px-4 text-left">
        <h2 className="text-2xl font-extrabold mb-2 text-gray-900">Client Reflections</h2>

        <Suspense fallback={<SkeletonLoader />}>
          {loading ? (
            <SkeletonLoader />
          ) : reviews.length > 1 ? (
            <Slider {...settings}>
              {reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </Slider>
          ) : (
            reviews.map((review) => <ReviewCard key={review._id} review={review} />)
          )}
        </Suspense>
      </div>
    </section>
  );
};

export default ReviewSection;

