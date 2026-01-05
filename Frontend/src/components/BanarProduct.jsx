import React, { useState, useEffect } from 'react';
import image1 from '../assests/banner/image1.jpg';
import image2 from '../assests/banner/image2.jpg';
import image3 from '../assests/banner/image3.jpg';
import image4 from '../assests/banner/image4.jpg';
import image5 from '../assests/banner/image5.jpg';
import image7 from '../assests/banner/image7.jpg';
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

const BanarProduct = () => {
  const desktopImages = [image1, image2, image3, image4, image5, image7];
  const [currentImage, setCurrentImage] = useState(0);
 // Function to go to previous image
  const prevImage = () => {
    setCurrentImage((prev) => (prev === 0 ? desktopImages.length - 1 : prev - 1));
  };
 // Function to go to next image
  const nextImage = () => {
    setCurrentImage((prev) => (prev === desktopImages.length - 1 ? 0 : prev + 1));
  };
   // Auto-slide functionality
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentImage((prev) => (prev === desktopImages.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(slideInterval);
  }, [desktopImages.length]);

  return (
    <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 py-4">
      <div className="relative overflow-hidden w-full h-60 sm:h-72 md:h-96 rounded-lg">
        {/* Slider */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {desktopImages.map((imageUrl, index) => (
            <div className="min-w-full h-60 sm:h-72 md:h-96" key={index}>
              <img
                src={imageUrl}
                alt={`Banner ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between px-4 z-10">
          <button
            onClick={prevImage}
            aria-label="Previous Slide"
            className="bg-white shadow-md rounded-full p-2 text-xl hover:scale-110 transition"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={nextImage}
            aria-label="Next Slide"
            className="bg-white shadow-md rounded-full p-2 text-xl hover:scale-110 transition"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BanarProduct;
