import React from 'react';
import bannerImg from './../assets/Images/movie1.webp'; // your downloaded banner

function Banner() {
  return (
    <div className="relative w-full h-[300px] md:h-[500px]">
      <img
        src={bannerImg}
        alt="Banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-5 left-5 text-white">
        <h1 className="text-2xl md:text-4xl font-bold">Disney+ Hotstar Clone</h1>
        <p className="max-w-md mt-2 text-sm md:text-lg">
          Watch your favorite movies and series anytime, anywhere.
        </p>
      </div>
    </div>
  );
}

export default Banner;