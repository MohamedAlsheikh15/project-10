import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../../components/store/authApi";
import { setCredentials } from "../../components/store/authSlice";
import { FaRegUser, FaLock } from "react-icons/fa";
import "./auth.css";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await login(formData).unwrap();

      dispatch(
        setCredentials({
          user: response,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        }),
      );

      navigate("/");
    } catch (error) {
      console.error("Login Error:", error);
      alert(error?.data?.message || "Invalid username or password");
    }
  };

  return (
    <section className="auth_page">
      <div className="auth_container">
        <div className="auth_header">
          <h2>Welcome Back!</h2>
          <p>Login to continue shopping with us.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="auth_input">
            <FaRegUser />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth_input">
            <FaLock />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn auth_btn" type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth_switch">
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>
      </div>
    </section>
  );
}
