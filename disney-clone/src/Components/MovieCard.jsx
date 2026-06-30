import React from 'react'
import { Link } from 'react-router-dom'

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function MovieCard({ movie }) {
  return (
    <div className="w-[180px] flex-shrink-0 cursor-pointer hover:scale-105 transition-all duration-200 ease-in">
      <Link to={`/movie/${movie.id}`}>
        <div className="w-[180px] h-[180px] overflow-hidden rounded-lg">
          <img 
            src={IMAGE_BASE_URL + movie.poster_path} 
            alt={movie.title || movie.name} 
            className="w-full h-full object-cover rounded-lg hover:border-[3px] border-gray-400"
          />
        </div>
        <h2 className="text-white mt-2 text-sm text-center line-clamp-1">
          {movie.title || movie.name}
        </h2>
      </Link>
    </div>
  )
}

export default MovieCard