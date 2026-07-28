import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../../API/service.js";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const register = async (event) => {
    event.preventDefault();

    try {
      const response = await api.post("http://localhost:3000/api/register", {
        name,
        email,
        password,
      });

      localStorage.setItem(
        "token",

        response.data.token,
      );
      console.log(response.data);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  return (
    <div className="main-container">
      <div className="login-container">
        <h2>Register</h2>
        <form className="form-group" onSubmit={register}>
          <label>
            Name:
            <input
              className="input-field"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Email:
            <input
              className="input-field"
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Password:
            <input
              className="input-field"
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button className="btn" type="submit">
            Sign-up
          </button>
          <p>
            If you have an account, please <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
