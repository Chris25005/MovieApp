import React from "react";
import { Link } from "react-router-dom";

const Favorites = ({ favorites, toggleFavorite }) => {
  if (favorites.length === 0) {
    return (
      <div className="p-6 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Your Favorites</h2>
        <p>No favorite movies yet. Go add some from Home!</p>
        <Link
          to="/"
          className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          ⬅ Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-6">Your Favorite Movies</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {favorites.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-gray-800 p-4 rounded-lg shadow-lg"
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x445?text=No+Image"
              }
              alt={movie.Title}
              className="w-full h-64 object-cover rounded-lg mb-2"
            />
            <h3 className="text-lg font-semibold">{movie.Title}</h3>
            <p className="text-sm">{movie.Year}</p>

            {/* View Details */}
            <Link
              to={`/movie/${movie.imdbID}`}
              className="block mt-2 text-blue-400 hover:underline"
            >
              View Details
            </Link>

            {/* Remove from Favorites */}
            <button
              onClick={() => toggleFavorite(movie)}
              className="mt-2 w-full bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
            >
              Remove Favorite
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
