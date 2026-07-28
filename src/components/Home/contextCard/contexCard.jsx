import { useState, useEffect } from "react";
import { useMovie } from "../../../context/MovieContext.jsx";

function ContextCard() {
  const { movie } = useMovie();
  if (!movie || movie.length === 0) {
    return <div>Loading...</div>;
  }
  const [currentIndex, setCurrentIndex] = useState(0);

  const movies = movie[currentIndex];
  console.log("movies", movies);

  useEffect(() => {
    if (!movie || movie.length === 0) return;

    const intervel = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % movie.length);
    }, 30000);
    return () => clearInterval(intervel);
  }, [movie]);

  return (
    <div
      className="contextrcard-container flex flex-col content-center h-screen w-auto bg-center bg-cover "
      style={{
        backgroundImage: `url(${movies.banner_url})`,
      }}
    >
      <div className="card-content content-around w-100 mt-60 mb-10 ml-20 flex-col ">
        <div className="content-lable rounded-sm w-15 text-white text-center mb-3 bg-red-600 ">
          Movie
        </div>
        <div className="card-title text-6xl tracking-tight font-bold text-left text-white  mb-4">
          {movies.title}
        </div>
        <div className="card-description text-left  text-white mb-4">
          {movies.description}
        </div>
        <div className="card-button flex gap-3 ">
          <button className="rounded-sm bg-cyan-700 w-20  text-sm font-semibold text-black bg-white transition hover:bg-gray-300">
            Play
          </button>
          <button className="rounded-sm bg-cyan-700  px-4 py-2 text-sm font-semibold  bg-gray-400 text-white transition hover:bg-gray-600">
            More Info
          </button>
        </div>
      </div>
      <div className="movie-card relative group flex gap-2 ml-10 mb-10 mr-10 w-auto  ">
        <button
          className=" h-40  
          bg-black/80 hover:bg-black text-white transition duration-300 rounded-sm p-2"
        >
          ⬅️
        </button>
        <div className="movie-card-content  flex overflow-x-auto hide-scrollbar gap-3 ">
          {movie.map((item) => (
            <div key={item.id} className="w-60 flex-shrink-0">
              <img
                src={item.banner_url}
                alt={item.title}
                className="w-full h-40 rounded-lg overflow-hidden"
              />

              <div className="p-1">
                <h2 className="text-gray-500 text-md font-semibold">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <button
          className=" h-40  
         bg-black/80 hover:bg-black text-white transition duration-300 rounded-sm p-2"
        >
          ➡️
        </button>
      </div>
    </div>
  );
}
export default ContextCard;
