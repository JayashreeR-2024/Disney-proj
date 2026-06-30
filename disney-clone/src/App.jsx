import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Slider from './Components/Slider';
import ProductionHouse from './Components/ProductionHouse';
import GenreMovieList from './Components/GenreMovieList';
import MovieDetail from './Pages/MovieDetail';
import SearchPage from './Pages/SearchPage';
import Watchlist from './Pages/Watchlist';
import OriginalsPage from './Pages/OriginalsPage';
import MoviesPage from './Pages/MoviesPage';
import SeriesPage from './Pages/SeriesPage';
import LoginPage from './Pages/LoginPage';
import ProtectedRoute from './Components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="bg-black min-h-screen">
        <Header />
        <Routes>
          {/* Login Page - default route for non-logged users */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Home Page */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <>
                  <Slider />
                  <ProductionHouse />
                  <GenreMovieList />
                </>
              </ProtectedRoute>
            }
          />

          {/* Movie Detail Page */}
          <Route
            path="/movie/:id"
            element={
              <ProtectedRoute>
                <MovieDetail />
              </ProtectedRoute>
            }
          />

          {/* Search Page */}
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            }
          />

          {/* Watchlist Page */}
          <Route
            path="/watchlist"
            element={
              <ProtectedRoute>
                <Watchlist />
              </ProtectedRoute>
            }
          />

          {/* Menu Pages */}
          <Route
            path="/originals"
            element={
              <ProtectedRoute>
                <OriginalsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/movies"
            element={
              <ProtectedRoute>
                <MoviesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/series"
            element={
              <ProtectedRoute>
                <SeriesPage />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;