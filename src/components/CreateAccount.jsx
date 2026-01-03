import React, { useState } from "react";
import { Link } from "react-router-dom";

const CreateAccount = () => {
  const [form, setForm] = useState({
    organizerName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    console.log("Signup Data:", form);
  };

  return (
    <div
      className="container-fluid min-vh-100 d-flex align-items-center"
      style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          {/* 🔥 Wider card on desktop */}
          <div className="col-xl-5 col-lg-6 col-md-8 col-sm-12">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">

                <h3 className="text-center fw-bold mb-2">
                  Create Account
                </h3>
                <p className="text-center text-muted mb-4">
                  Register to start managing your events
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Organizer Name */}
                  <div className="mb-3">
                    <label className="form-label">Organizer Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="organizerName"
                      placeholder="Enter organizer name"
                      value={form.organizerName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      name="email"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      name="password"
                      placeholder="Create password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      name="confirmPassword"
                      placeholder="Confirm password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <div className="alert alert-danger py-2">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                  >
                    Create Account
                  </button>
                </form>

                <div className="text-center mt-3">
                  <span className="text-muted">Already have an account? </span>
                  <Link to="/login" className="fw-semibold text-primary text-decoration-none">
                    Login
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
