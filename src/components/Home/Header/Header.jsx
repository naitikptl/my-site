import { Link } from "react-router-dom";
import { useState, useEffect , useRef } from "react";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);



  return (
    <header
      className={`header-container fixed top-0 left-0 w-full z-50 flex items-center justify-between h-16 transition-all duration-300 ${
        isScrolled
          ? "bg-black text-white shadow-lg"
          : "bg-transparent text-black-900"
      }`}
    >
      <div className="My-logo flex ml-10 gap-3"> MY LOGO </div>
      <div className="text-lg font-bold">
        <li className="flex gap-3 text-lg font-normal mr-10">
          <Link to="/">Home</Link>
          <Link to="/about">TV Shows</Link>
          <Link to="/Movies">Movies</Link>
          <Link to="/contact">New & Popular</Link>
          <Link to="/contact">Watchlist</Link>
        </li>
      </div>
      <div className=" flex items-center justify-end gap-3  ">
        <Link
          to="/login"
          className="rounded-full bg-cyan-700  px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-800"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="rounded-full bg-slate-900 mr-15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Sign-up
        </Link>
      </div>
    </header>
  );
}
export default Header;
