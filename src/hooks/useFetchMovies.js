import { useState, useEffect } from 'react';
import { searchMovies } from '../services/api';

export const useFetchMovies = (query) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setError(null);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      
      const result = await searchMovies(query);
      
      if (result.success) {
        setMovies(result.data);
      } else {
        setError(result.error);
        setMovies([]);
      }
      
      setLoading(false);
    };

    const timeoutId = setTimeout(fetchMovies, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return { movies, loading, error };
};