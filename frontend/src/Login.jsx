import { FaUser, FaEye } from "react-icons/fa";
import "./App.css";

export default function Login({ onLogin }) {
  return (
    <div className="login-bg">
      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">K</div>

        <h1>WELCOME TO</h1>
        <h2>KALUSUGAN</h2>

        {/* Username */}
        <div className="input-box">
          <input type="text" placeholder="Username" />
          <FaUser className="input-icon" />
        </div>

        {/* Password */}
        <div className="input-box">
          <input type="password" placeholder="Password" />
          <FaEye className="input-icon" />
        </div>

        <button className="login-btn" onClick={onLogin}>
          LOGIN
        </button>

        <p className="forgot">Forgot your password?</p>
      </div>
    </div>
  );
}
