import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "bd59f314"; // replace with your OMDB API key if stored differently

const MovieDetails = () => {
  const { id } = useParams(); // imdbID from route
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await res.json();
        if (data && data.Response !== "False") {
          setMovie(data);
        }
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <div className="p-6 text-center text-white">
        <p>Loading movie details...</p>
      </div>
    );
  }

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6 text-white">
      {/* Poster */}
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/400x600?text=No+Image"
        }
        alt={movie.Title}
        className="w-64 h-auto rounded-lg shadow-lg"
      />

      {/* Movie Info */}
      <div>
        <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
        <p className="text-gray-300 mb-2">
          {movie.Year} • {movie.Runtime} • {movie.Genre}
        </p>
        <p className="mb-4">{movie.Plot}</p>

        <p>
          <strong>Director:</strong> {movie.Director}
        </p>
        <p>
          <strong>Actors:</strong> {movie.Actors}
        </p>
        <p>
          <strong>Language:</strong> {movie.Language}
        </p>
        <p>
          <strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}
        </p>

        <Link
          to="/"
          className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default MovieDetails;
