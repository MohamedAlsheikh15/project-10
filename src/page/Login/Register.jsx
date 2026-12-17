
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../components/store/authApi";
import { FaRegUser, FaLock, FaEnvelope } from "react-icons/fa";
import "./auth.css";

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    username: "",
    email: "",
    password: "",
  });

  const [register, { isLoading }] = useRegisterMutation();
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
      await register({
        ...formData,
        age: Number(formData.age),
      }).unwrap();

      alert(
        "Your account request was successful. Note: DummyJSON does not permanently save new users."
      );

      navigate("/login");
    } catch (error) {
      console.error("Register Error:", error);
      alert(error?.data?.message || "Registration failed");
    }
  };

  return (
    <section className="auth_page">
      <div className="auth_container">
        <div className="auth_header">
          <h2>Create Account</h2>
          <p>Join us and enjoy your shopping experience.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="auth_input">
            <FaRegUser />
            <input
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth_input">
            <FaRegUser />
            <input
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth_input">
            <FaEnvelope />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth_input">
            <FaRegUser />
            <input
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
              minLength={6}
              required
            />
          </div>

          <div className="auth_input">
            <FaRegUser />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              min="13"
              required
            />
          </div>

          <button className="btn auth_btn" type="submit" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="auth_switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}
