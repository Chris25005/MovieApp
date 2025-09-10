const SearchBar = ({ query, setQuery, type, setType, handleSearch }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 my-6">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
        className="border p-2 w-full sm:w-1/2 rounded"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
