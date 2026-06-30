// Pages/SearchPage.jsx
import React, { useState } from "react";
import axios from "axios";

const API_KEY = "6a1aa006c54f30022e048eb20d38cf86";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    const resp = await axios.get(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );
    setResults(resp.data.results);
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Search Movies</h1>

      <form onSubmit={handleSearch} className="mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          className="p-2 text-black rounded-l-md w-64"
        />
        <button type="submit" className="bg-blue-600 px-4 py-2 rounded-r-md">
          Search
        </button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {results.map((movie) => (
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

export default SearchPage;