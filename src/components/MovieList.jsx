import MovieCard from './MovieCard';

const MovieList = ({ movies, onMovieSelect, searchTerm }) => {
  const popularSearches = [
    'Inception', 
    'Avatar', 
    'Titanic', 
    'The Dark Knight', 
    'Interstellar'
  ];

  if (!movies || movies.length === 0) {
    if (!searchTerm) {
      return null;
    }

    return (
      <div className="text-center py-16">
        <p className="text-gray-400 mb-6">
          No results for "{searchTerm}"
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          {popularSearches.map((movie) => (
            <button
              key={movie}
              onClick={() => {
                const searchInput = document.querySelector('input');
                if (searchInput) {
                  searchInput.value = movie;
                  const event = new Event('submit', { bubbles: true });
                  searchInput.closest('form')?.dispatchEvent(event);
                }
              }}
              className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-full transition"
            >
              {movie}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {searchTerm && (
        <p className="text-sm text-gray-400 mb-4 text-center">
          {movies.length} results
        </p>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => onMovieSelect(movie.imdbID)}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;