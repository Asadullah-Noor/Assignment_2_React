import React from 'react';

const GalleryCard = ({ image, title, price }) => {
  return (
    <div className="rounded-xl shadow-lg overflow-hidden text-white bg-gradient-to-b from-gray-700 to-gray-900 flex flex-col items-center text-center p-4 
                    transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:from-gray-800 hover:to-black">
      <img
        src={image}
        alt={title}
        className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-contain mb-4"
      />
      <h1 className="font-semibold text-base sm:text-lg md:text-xl mb-2 line-clamp-2">
        {title}
      </h1>
      <p className="text-cyan-300 font-semibold text-sm sm:text-base">
        Price: ${price}
      </p>
    </div>
  );
};

export default GalleryCard;
