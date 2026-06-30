// Pages/Watchlist.jsx
import React, { useState } from "react";

function Watchlist() {
  const [watchlist] = useState([
    { id: 1, title: "Avengers", poster: "/dummy-poster.jpg" },
    { id: 2, title: "Frozen II", poster: "/dummy-poster.jpg" },
  ]);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Your Watchlist</h1>

      {watchlist.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {watchlist.map((movie) => (
            <div key={movie.id} className="text-center">
              <img
                src={movie.poster}
                alt={movie.title}
                className="rounded-md hover:scale-105 transition-all"
              />
              <h2 className="mt-2 text-sm">{movie.title}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;