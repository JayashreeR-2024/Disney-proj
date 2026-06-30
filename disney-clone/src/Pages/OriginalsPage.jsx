// Pages/OriginalsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "6a1aa006c54f30022e048eb20d38cf86";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function OriginalsPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`)
      .then((resp) => setMovies(resp.data.results));
  }, []);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Disney Originals</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="text-center">
            <img
              src={IMAGE_BASE_URL + movie.poster_path}
              alt={movie.name}
              className="rounded-md hover:scale-105 transition-all"
            />
            <h2 className="mt-2 text-sm">{movie.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OriginalsPage;