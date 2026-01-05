import React from "react";
import { motion } from "framer-motion";

interface ImageGridProps {
  images: string[];
  loading: boolean;
  error: string | null;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, loading, error }) => {
  return (
    <div className="flex-1 grid grid-cols-3 gap-4 px-4 md:px-8">
      {loading ? (
        Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="w-full h-48 bg-gray-800 rounded-lg animate-pulse"
          ></div>
        ))
      ) : error ? (
        <p className="col-span-full text-red-500">{error}</p>
      ) : (
        images.slice(0, 12).map((src, index) => (
          <motion.div
            key={index}
            className={`relative overflow-hidden rounded-lg shadow-lg transform transition-transform hover:scale-105 ${
              index % 5 === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <img
              src={src}
              alt={`Gallery Image ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))
      )}
    </div>
  );
};

export default ImageGrid;