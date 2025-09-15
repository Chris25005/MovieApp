import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "bd59f314"; // replace with your OMDB key

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await res.json();
        setMovie(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <p className="text-center text-xl mt-10">Loading...</p>;
  }

  if (!movie || movie.Response === "False") {
    return <p className="text-center text-red-500 mt-10">Movie not found.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-block mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow"
      >
        ← Back to Home
      </Link>

      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Poster on left */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x445?text=No+Image"
            }
            alt={movie.Title}
            className="rounded-lg shadow-lg w-72"
          />
        </div>

        {/* Movie details on right */}
        <div className="w-full md:w-2/3">
          <h1 className="text-4xl font-bold mb-4">{movie.Title}</h1>
          <p className="text-lg mb-2">
            <strong>Year:</strong> {movie.Year}
          </p>
          <p className="text-lg mb-2">
            <strong>Genre:</strong> {movie.Genre}
          </p>
          <p className="text-lg mb-2">
            <strong>Director:</strong> {movie.Director}
          </p>
          <p className="text-lg mb-2">
            <strong>Actors:</strong> {movie.Actors}
          </p>
          <p className="text-lg leading-relaxed mt-4">
            <strong>Plot:</strong> {movie.Plot}
          </p>
        </div>
      </div>
    </div>
  );
};


export default MovieDetails;
