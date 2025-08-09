import { useState } from 'react';
import './App.css';
import Header from './Components/Header';
import Banner from './Components/Banner';
import MovieSection from './Components/MovieSection';
import Footer from './Components/Footer';

import movie1 from './assets/Images/movie1.jpg';
import movie2 from './assets/Images/movie2.jpg';
import movie3 from './assets/Images/movie3.jpg';

function App() {
  const movies = [movie1, movie2, movie3, movie1, movie2];

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <Banner />
      <MovieSection title="Recommended for You" movies={movies} />
      <MovieSection title="New Releases" movies={movies} />
      <MovieSection title="Trending Now" movies={movies} />
      <div className='mt-auto'>
        <Footer/>
      </div>
    </div>
  );
}

export default App;