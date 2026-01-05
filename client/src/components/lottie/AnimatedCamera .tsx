import React from 'react';
import cameraAnimation from '../../assets/lottie/Animation - 1729281109241.json';
import Lottie from 'lottie-react';

const AnimatedCamera: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <Lottie animationData={cameraAnimation} loop={true} />
    </div>
  );
};

export default AnimatedCamera;