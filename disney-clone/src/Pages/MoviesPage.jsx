// Pages/MoviesPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "6a1aa006c54f30022e048eb20d38cf86";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MoviesPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`) // 28 = Action
      .then((resp) => setMovies(resp.data.results));
  }, []);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Movies</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="text-center">
            <img
              src={IMAGE_BASE_URL + movie.poster_path}
              alt={movie.title}
              className="rounded-md hover:scale-105 transition-all"
            />
            <h2 className="mt-2 text-sm">{movie.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MoviesPage;