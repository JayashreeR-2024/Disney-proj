import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import GlobalApi from "../Services/GlobalApi";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    GlobalApi.getMovieById(id).then((resp) => {
      setMovie(resp.data);
    });
  }, [id]);

  if (!movie) return <p className="text-white p-6">Loading...</p>;

  const trailer = movie.videos.results.find((v) => v.type === "Trailer");

  return (
    <div className="text-white p-6">
      <img
        src={IMAGE_BASE_URL + movie.backdrop_path}
        alt={movie.title}
        className="w-full h-[400px] object-cover rounded"
      />
      <h1 className="text-3xl mt-4">{movie.title}</h1>
      <p className="text-gray-400">Release: {movie.release_date}</p>
      <p className="mt-2">{movie.overview}</p>
      <p className="mt-2">⭐ {movie.vote_average}</p>

      {trailer && (
        <iframe
          className="mt-4 w-full h-[400px]"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title="Trailer"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}

export default MovieDetail;