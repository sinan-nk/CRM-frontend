import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthInput from "../components/common/AuthInput";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  industry: "",
  country: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    Object.entries(form).forEach(([k, v]) => {
      if (!v) errs[k] = "Required";
    });
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Registration successful! Redirecting...");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(data.message || "Registration failed.");
      }
    } catch {
      setMessage("Network error.");
    }
    setLoading(false);
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-sm p-4"
        style={{ maxWidth: 600, width: "100%" }}
      >
        <h3 className="text-center mb-4 fw-bold">Register</h3>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="row">
            <div className="col-md-6">
              <AuthInput
                label="First Name"
                name="firstName"
                value={form.firstName}
                placeholder="Enter your first name"
                onChange={handleChange}
                error={errors.firstName}
              />
            </div>
            <div className="col-md-6">
              <AuthInput
                label="Last Name"
                name="lastName"
                value={form.lastName}
                placeholder="Enter your last name"
                onChange={handleChange}
                error={errors.lastName}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <AuthInput
                label="Email"
                name="email"
                type="email"
                value={form.email}
                placeholder="Enter your email"
                onChange={handleChange}
                error={errors.email}
              />
            </div>
            <div className="col-md-6">
              <AuthInput
                label="Phone Number"
                name="phone"
                value={form.phone}
                placeholder="Enter your phone number"
                onChange={handleChange}
                error={errors.phone}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <AuthInput
                label="Company Name"
                name="company"
                value={form.company}
                placeholder="Enter your company name"
                onChange={handleChange}
                error={errors.company}
              />
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Industry Type</label>
                <select
                  className={`form-select${
                    errors.industry ? " is-invalid" : ""
                  }`}
                  name="industry"
                  value={form.industry}
                  onChange={handleChange}
                >
                  <option value="">Choose</option>
                  <option>IT</option>
                  <option>Finance</option>
                  <option>Healthcare</option>
                  <option>Education</option>
                  <option>Other</option>
                </select>
                {errors.industry && (
                  <div className="invalid-feedback">{errors.industry}</div>
                )}
              </div>
            </div>
          </div>
          <AuthInput
            label="Country or Region"
            name="country"
            value={form.country}
            placeholder="Enter your country or region"
            onChange={handleChange}
            error={errors.country}
          />
          <div className="row">
            <div className="col-md-6">
              <AuthInput
                label="Password"
                name="password"
                type="password"
                value={form.password}
                placeholder="Enter your password"
                onChange={handleChange}
                error={errors.password}
              />
            </div>
            <div className="col-md-6">
              <AuthInput
                label="Retype Password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                placeholder="Retype your password"
                onChange={handleChange}
                error={errors.confirmPassword}
              />
            </div>
          </div>
          <button
            className="btn w-50 mt-2"
            type="submit"
            disabled={loading}
            style={{ backgroundColor: "#5a48dc", color: "white" }}
          >
            {loading ? "Registering..." : "Register"}
          </button>
          {message && (
            <div className="text-center mt-3 text-danger">{message}</div>
          )}
        </form>
        <div className="text-center mt-3">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
