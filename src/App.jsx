import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./Auth/Login/Login.jsx";
import Signup from "./Auth/Sign-up/Sign-up.jsx";
import Home from "./components/Home/Home.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
