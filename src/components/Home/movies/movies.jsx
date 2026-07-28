import { useMovie } from "../../../context/MovieContext.jsx";
import { useState } from "react";

function Movies() {
  const { movie } = useMovie();
  const [movies, setMovies] = useState([]);

  console.log("movies page ", movies);

  return (
    <div className="movies-container h-fit bg-black">
      <div className="movies-content max-h-fit flex-col gap-4 p-4">
        <div className=" text-white text-4xl font-bold mb-4">Tranding Now</div>

        <div className="flex overflow-x-auto hide-scrollbar  gap-5">
          {movie.map((item) => (
            <div key={item.id} className="w-40 flex-shrink-0">
              <img
                src={item.poster_url}
                alt={item.title}
                className="w-full h-60 rounded-lg overflow-hidden"
              />

              <div className="p-1">
                <h2 className="text-gray-500 text-md font-semibold">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="movies-content max-h-fit flex-col gap-4 p-4">
        <div className=" text-white text-4xl font-bold mb-4">Tranding Now</div>

        <div className="flex flex-nowrap overflow-x-auto hide-scrollbar gap-5">
          {movie.map((item) => (
            <div key={item.id} className="w-40 flex-shrink-0">
              <img
                src={item.poster_url}
                alt={item.title}
                className="w-full h-60 rounded-lg overflow-hidden"
              />

              <div className="p-1">
                <h2 className="text-gray-500 text-md font-semibold">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <div className="movies-content max-h-fit flex-col flex-nowrap gap-4 p-4">
          <div className=" text-white text-4xl font-bold mb-4">
            Tranding Now
          </div>

          <div className="flex flex-nowrap overflow-x-auto hide-scrollbar gap-5">
            {movie.map((item) => (
              <div key={item.id} className="w-40 flex-shrink-0">
                <img
                  src={item.poster_url}
                  alt={item.title}
                  className="w-full h-60 rounded-lg overflow-hidden"
                />

                <div className="p-1">
                  <h2 className="text-gray-500 text-md font-semibold">
                    {item.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Movies;
