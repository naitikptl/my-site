import Header from "./Header/Header.jsx";
import ContextCard from "./contextCard/contexCard.jsx";
import Movies from "./movies/movies.jsx";
import { useEffect, useState, useContext } from "react";
import { useMovie } from "../../context/MovieContext.jsx";

function Home() {
  const { movie, setMovie } = useMovie();
  useEffect(() => {
    setMovie(movie);
    console.log("Movie data in Home component:", movie);
  }, []);
  return (
    <>
      <Header />
      <ContextCard />
      <Movies />
    </>
  );
}
export default Home;
