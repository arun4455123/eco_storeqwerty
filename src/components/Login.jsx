import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  return(

    <div className="login-page">

      <div className="login-container">

        <h2 className="login-title">EcoStore Login</h2>

        <input
          className="login-input"
          type="email"
          placeholder="Email Address"
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
        />

        <button
          className="login-button"
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="login-links">
          <p>Forgot password?</p>
        </div>

      </div>

    </div>

  );
}

export default Login;