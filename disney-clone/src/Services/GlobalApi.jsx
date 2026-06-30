import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const api_key = "6a1aa006c54f30022e048eb20d38cf86"; 

const movieByGenreBaseURL =
  movieBaseUrl + "/discover/movie?api_key=" + api_key;

// ✅ 1. Trending Movies
const getTrendingVideos = axios.get(
  movieBaseUrl + "/trending/movie/week?api_key=" + api_key
);

// ✅ 2. Popular Movies
const getPopularMovies = axios.get(
  movieBaseUrl + "/movie/popular?api_key=" + api_key
);

// ✅ 3. Upcoming Movies
const getUpcomingMovies = axios.get(
  movieBaseUrl + "/movie/upcoming?api_key=" + api_key
);

// ✅ 4. Movie by Genre
const getMovieByGenreId = (id) =>
  axios.get(movieByGenreBaseURL + "&with_genres=" + id);

// ✅ 5. Genres List
const getGenres = axios.get(
  movieBaseUrl + "/genre/movie/list?api_key=" + api_key
);

// ✅ 6. Movie Details (with trailer)
const getMovieById = (id) =>
  axios.get(
    movieBaseUrl + `/movie/${id}?api_key=${api_key}&append_to_response=videos`
  );

// ✅ 7. Search Movies
const searchMovies = (query) =>
  axios.get(movieBaseUrl + `/search/movie?api_key=${api_key}&query=${query}`);

// ✅ 8. Popular TV Series
const getPopularSeries = () =>
  axios.get(movieBaseUrl + `/tv/popular?api_key=${api_key}`);

// ✅ 9. Trending TV Series
const getTrendingSeries = () =>
  axios.get(movieBaseUrl + `/trending/tv/week?api_key=${api_key}`);

// ✅ 10. TV Series Details (with trailer)
const getSeriesById = (id) =>
  axios.get(
    movieBaseUrl + `/tv/${id}?api_key=${api_key}&append_to_response=videos`
  );

export default {
  getTrendingVideos,
  getPopularMovies,
  getUpcomingMovies,
  getMovieByGenreId,
  getGenres,
  getMovieById,
  searchMovies,
  getPopularSeries,
  getTrendingSeries,
  getSeriesById,
};