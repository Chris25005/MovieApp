import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/?t=avengers&apikey=aacdb714';

export const fetchMovies = async (query, page = 1, type = "") => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        s: query,
        page,
        type,
        apikey: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        i: id,
        plot: "full",
        apikey: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
