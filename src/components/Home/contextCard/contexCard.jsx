import { useState, useEffect, useRef } from "react";
import { useMovie } from "../../../context/MovieContext.jsx";

function ContextCard() {
  const { movie } = useMovie();

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  // if (!movie || movie.length === 0) {
  //   return <div>Loading...</div>;
  // }

  // const movies = movie[currentIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % movie.length);
    }, 30000);

    console.log("movie");

    return () => clearInterval(interval);
  }, [movie]);
  if (!movie || movie.length === 0) {
    return <div>Loading...</div>;
  }

  const movies = movie[currentIndex];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -800,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 800,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className="flex flex-col h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${movies.banner_url})`,
      }}
    >
      {/* Banner Content */}
      <div className="mt-60 ml-20 w-[500px]">
        <div className="bg-red-600 text-white rounded px-3 py-1 w-fit mb-4">
          Movie
        </div>

        <h1 className="text-6xl font-bold text-white mb-4">{movies.title}</h1>

        <p className="text-white mb-6">{movies.description}</p>

        <div className="flex gap-3">
          <button className="bg-white text-black px-6 py-2 rounded hover:bg-gray-300 font-semibold">
            ▶ Play
          </button>

          <button className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-700">
            More Info
          </button>
        </div>
      </div>

      <div className="relative flex gap-3 mx-10 mt-10  mb-10">
        <button
          onClick={scrollLeft}
          className="h-40 px-3 bg-black/80 hover:bg-black text-white rounded z-10"
        >
          ⬅
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto items-center gap-4 hide-scrollbar scroll-smooth"
        >
          {movie.map((item, index) => (
            <div
              key={item.id}
              className="w-60 flex-shrink-0 cursor-pointer"
              onClick={() => setCurrentIndex(index)}
            >
              <img
                src={item.banner_url}
                alt={item.title}
                className="w-full h-40 rounded-lg object-cover hover:scale-120 transition duration-300"
              />

              <h2 className="text-white mt-2 text-center font-semibold">
                {item.title}
              </h2>
            </div>
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="h-40 px-3 bg-black/80 hover:bg-black text-white rounded z-10"
        >
          ➡
        </button>
      </div>
    </div>
  );
}

export default ContextCard;
