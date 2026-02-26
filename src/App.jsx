import { useState } from 'react';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import Loader from './components/Loader';
import { useFetchMovies } from './hooks/useFetchMovies';

function App() {
  const [query, setQuery] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const { movies, loading, error } = useFetchMovies(query);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
  };

  const handleMovieSelect = (imdbID) => {
    setSelectedMovieId(imdbID);
  };

  const handleCloseDetails = () => {
    setSelectedMovieId(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-light tracking-wide text-gray-800">
            moviedb
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <SearchBar onSearch={handleSearch} />
        
        {error && (
          <div className="text-red-500 text-center p-4 max-w-md mx-auto mt-8">
            {error}
          </div>
        )}
        
        {loading && <Loader />}
        
        {!loading && !error && (
          <MovieList 
            movies={movies} 
            onMovieSelect={handleMovieSelect}
            searchTerm={query}
          />
        )}
      </main>

      {selectedMovieId && (
        <MovieDetails imdbID={selectedMovieId} onClose={handleCloseDetails} />
      )}
    </div>
  );
}

export default App;