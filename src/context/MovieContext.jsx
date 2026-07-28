import { useState, useEffect, createContext, useContext } from "react";

import axios from "axios";

const MovieContext = createContext();

function MovieProvider({ children }) {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/movies`);
        setMovie(response.data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };
    fetchMovieDetails();
  }, []);
  return (
    <MovieContext.Provider value={{ movie, setMovie }}>
      {children}
    </MovieContext.Provider>
  );
}
export { MovieProvider };

export function useMovie() {
  return useContext(MovieContext);
}
