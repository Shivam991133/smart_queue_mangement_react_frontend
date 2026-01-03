import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Left Side */}
        <div className="login-left">
          <h1>Welcome Back 👋</h1>
          <p>
            Login to manage your dashboard, track activity and grow your
            business with us.
          </p>
        </div>

        {/* Right Side */}
        <div className="login-right">
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Login</button>
          </form>

          <div className="links">
            <span>Forgot password?</span>
            <span>Create account</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
