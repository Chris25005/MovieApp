import { useState } from "react";
import { fetchMovies } from "../services/omdbApi";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

const Home = ({ favorites, toggleFavorite }) => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState(""); // 👈 type state
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState("");

  const handleSearch = async (page = 1) => {
    if (!query) {
      setError("Please enter a movie name.");
      return;
    }
    try {
      const data = await fetchMovies(query, page, type); // 👈 type passed
      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(parseInt(data.totalResults));
        setError("");
        setCurrentPage(page);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error);
      }
    } catch {
      setError("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="p-4">
      <SearchBar
        query={query}
        setQuery={setQuery}
        type={type}
        setType={setType}
        handleSearch={() => handleSearch(1)}
      />

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {totalResults > 10 && (
        <Pagination
          currentPage={currentPage}
          totalResults={totalResults}
          onPageChange={handleSearch}
        />
      )}
    </div>
  );
};

export default Home;
