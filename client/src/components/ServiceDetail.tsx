import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { fetchAlbums } from "../store/slice/albumsSlice";
import { motion, AnimatePresence } from "framer-motion";

const ServiceDetail: React.FC = () => {
  const { title, _id } = useParams<{ title: string; _id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  const { albumsData, loading, error } = useSelector((state: RootState) => state.albums);
  const [selectedClientIndex, setSelectedClientIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState<string>("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For hamburger menu

  useEffect(() => {
    if (_id) dispatch(fetchAlbums(_id));
  }, [_id, dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-black to-gray-900">
        <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <h2 className="text-5xl font-bold text-red-500">{error}</h2>
      </div>
    );
  }

  if (!albumsData.length) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <h2 className="text-5xl font-bold text-gray-500">No Albums Found</h2>
      </div>
    );
  }

  const currentAlbum = albumsData[selectedClientIndex];
  const videos = currentAlbum?.video || [];
  const images = currentAlbum?.images || [];

  const openModal = (image: string) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      {/* Main Layout */}
      <div className="flex h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">

        {/* Hamburger Menu */}
        {!isSidebarOpen && (
          <div className="fixed top-4 left-4 z-50 md:hidden">
            <button
              className="p-2 bg-cyan-500 rounded-full focus:outline-none shadow-md"
              onClick={() => setIsSidebarOpen(true)}
            >
              <svg
                className="w-6 h-6 text-black"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-gray-900 to-black p-6 z-40 transform transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            } md:translate-x-0 md:relative md:w-1/5`}
        >
          <button
            className="absolute top-4 right-4 text-white bg-red-500 rounded-full p-2 hover:scale-110 transition-transform md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            ✕
          </button>

          <h3 className="text-3xl font-extrabold text-cyan-400 mb-8 text-center neon-glow">
            Our Clients
          </h3>
          <ul className="space-y-4">
            {albumsData.map((album, index) => (
              <motion.li
                key={index}
                className={`p-4 rounded-xl text-lg font-bold text-center cursor-pointer transition-all duration-300 shadow-lg hover:scale-105 ${selectedClientIndex === index
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-black neon-border"
                  : "bg-glass hover:bg-glass-hover"
                  }`}
                onClick={() => {
                  setSelectedClientIndex(index);
                  setActiveVideoIndex(0);
                  setIsSidebarOpen(false); // Close the sidebar on click
                }}
                whileHover={{ scale: 1.05 }}
              >
                {album.clientName}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Overlay for Sidebar (Mobile) */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Right Section: Media Viewer */}
        {/* <div className="w-full md:w-4/5 h-full flex flex-col p-4 md:p-8 space-y-4 md:space-y-6 ml-0 md:ml-64"> */}

        <div className="w-full md:w-4/5 h-full flex flex-col pl-[60px] md:pl-0 p-4 md:p-8 space-y-4 md:space-y-6 ml-0 md:ml-64">
          {/* Video Section */}
          {videos.length > 0 && (
            <div className="flex flex-col h-1/2 md:h-[60%] rounded-xl bg-gradient-to-tl from-black via-gray-900 to-black shadow-2xl">
              <motion.video
                key={activeVideoIndex}
                src={videos[activeVideoIndex]}
                controls
                autoPlay
                loop
                className="w-full h-full rounded-xl shadow-lg object-cover neon-border"
              />
            </div>
          )}

          {/* Images Section */}
          {images.length > 0 && (
            <div className="h-1/2 md:h-[40%] overflow-y-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {images.map((image, index) => (
                  <motion.div
                    key={index}
                    className="relative rounded-xl overflow-hidden shadow-lg neon-glow hover:scale-105 transition-transform"
                    onClick={() => openModal(image)}
                  >
                    <img
                      src={image}
                      alt={`Image ${index}`}
                      className="w-full h-full object-cover cursor-pointer"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center backdrop-blur-md z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative p-4 md:p-8 bg-glass rounded-2xl shadow-xl overflow-hidden w-11/12 sm:w-3/4 md:w-1/2 lg:w-1/3"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <button
                className="absolute top-4 right-4 text-white bg-red-500 rounded-full p-2 hover:scale-110 transition-transform"
                onClick={closeModal}
              >
                ✕
              </button>
              <img src={modalImage} alt="Modal View" className="w-full h-auto rounded-xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ServiceDetail;