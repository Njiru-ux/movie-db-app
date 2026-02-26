const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === "True") {
      return { success: true, data: data.Search };
    } else {
      return { success: false, error: data.Error };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await fetch(
      `${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === "True") {
      return { success: true, data };
    } else {
      return { success: false, error: data.Error };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};