import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../API/service.js";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const signing = async (event) => {
    event.preventDefault();

    try {
      const response = await api.post("http://localhost:3000/api/login", {
        email,
        password,
      });

      localStorage.setItem("userId", response.data.userId);

      console.log(response.data);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error occurred while logging in:", error.response.data);
    }
  };

  return (
    <div className="main-container">
      <div className="login-container">
        <h2>Login</h2>

        <div className="form-group">
          <li>
            <label>Email:</label>
            <input
              className="input-field"
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </li>

          <li>
            <label>Password:</label>
            <input
              className="input-field"
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </li>
          <button className="btn" type="submit" onClick={signing}>
            Login
          </button>

          <Link to="/signup">
            <button className="btn">Sign-up</button>
          </Link>
          <Link to="/">
            <button className="btn">ByPass</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
