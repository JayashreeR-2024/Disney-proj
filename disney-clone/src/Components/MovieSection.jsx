import React from 'react';

function MovieSection({ title, movies }) {
  return (
    <div className="p-5">
      <h2 className="text-white text-lg md:text-2xl font-bold mb-3">{title}</h2>
      <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
        {movies.map((movie, index) => (
          <img
            key={index}
            src={movie}
            alt={title}
            className="w-[150px] h-[220px] object-cover rounded-md cursor-pointer hover:scale-105 transition-transform"
          />
        ))}
      </div>
    </div>
  );
}

export default MovieSection;