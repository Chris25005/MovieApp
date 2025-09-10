import { Link } from "react-router-dom";

const MovieCard = ({ movie, favorites, toggleFavorite }) => {
  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);

  return (
    <div className="bg-gray-800 text-white p-4 rounded-lg shadow-lg">
      {/* Movie Poster */}
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x445?text=No+Image"
        }
        alt={movie.Title}
        className="w-full h-64 object-cover rounded-lg mb-2"
      />

      {/* Title & Year */}
      <h2 className="text-lg font-semibold">{movie.Title}</h2>
      <p className="text-sm">{movie.Year}</p>

      {/* Details Button */}
      <Link
        to={`/movie/${movie.imdbID}`}
        className="block mt-2 text-blue-400 hover:underline"
      >
        View Details
      </Link>

      {/* Favorite Toggle Button */}
      <button
        onClick={() => toggleFavorite(movie)}
        className={`mt-2 w-full px-3 py-1 rounded-lg transition ${
          isFavorite
            ? "bg-red-600 hover:bg-red-700"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {isFavorite ? "Remove Favorite" : "Add to Favorites"}
      </button>
    </div>
  );
};

export default MovieCard;
