import React, { useEffect, useState } from 'react';
import GlobalApi from '../Services/GlobalApi';
import MovieCard from '../Components/MovieCard';

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function SeriesPage() {
  const [seriesList, setSeriesList] = useState([]);

  useEffect(() => {
    getSeries();
  }, []);

  const getSeries = () => {
    // Fetch popular TV series from TMDB
    GlobalApi.getSeries().then(resp => {
      console.log(resp.data.results);
      setSeriesList(resp.data.results);
    });
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-6">TV Series</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {seriesList.map((series) => (
          <div key={series.id} className="hover:scale-105 transition-all duration-150">
            <img 
              src={IMAGE_BASE_URL + series.poster_path} 
              alt={series.name} 
              className="w-full rounded-lg hover:border-[3px] border-gray-400 cursor-pointer"
            />
            <h2 className="mt-2 text-sm md:text-base">{series.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeriesPage;