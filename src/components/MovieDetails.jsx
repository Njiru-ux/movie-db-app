import { useState, useEffect } from 'react';
import { getMovieDetails } from '../services/api';
import Loader from './Loader';

const MovieDetails = ({ imdbID, onClose }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const result = await getMovieDetails(imdbID);
      
      if (result.success) {
        setMovie(result.data);
      } else {
        setError(result.error);
      }
      setLoading(false);
    };

    fetchDetails();
  }, [imdbID]);

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <button
            onClick={onClose}
            className="float-right text-gray-400 hover:text-gray-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
              alt={movie.Title}
              className="w-48 h-72 object-cover rounded-lg mx-auto md:mx-0"
            />
            
            <div className="flex-1">
              <h2 className="text-2xl font-light mb-2">
                {movie.Title} <span className="text-gray-400">({movie.Year})</span>
              </h2>
              
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                <span>{movie.Runtime}</span>
                <span>{movie.Rated}</span>
              </div>
              
              <div className="mb-4">
                {movie.Genre?.split(', ').map(genre => (
                  <span
                    key={genre}
                    className="inline-block bg-gray-100 rounded-full px-3 py-1 text-xs mr-2 mb-2 text-gray-600"
                  >
                    {genre}
                  </span>
                ))}
              </div>
              
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Plot</h3>
                <p className="text-gray-700 text-sm">{movie.Plot}</p>
              </div>
              
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Cast</h3>
                <p className="text-gray-700 text-sm">{movie.Actors}</p>
              </div>
              
              <div className="flex gap-4">
                {movie.Ratings?.map((rating, index) => (
                  <div key={index} className="text-xs">
                    <span className="text-gray-500">{rating.Source}:</span>
                    <span className="ml-1 text-gray-700 font-medium">{rating.Value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;