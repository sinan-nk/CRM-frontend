import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AuthInput from "../components/common/AuthInput";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [tokenValid, setTokenValid] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (!tokenParam) {
      setError("Invalid reset link. Please request a new password reset.");
      return;
    }
    setToken(tokenParam);
    verifyToken(tokenParam);
  }, [searchParams]);

  const verifyToken = async (token) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/verify-reset-token/${token}`
      );
      if (response.ok) {
        setTokenValid(true);
      } else {
        setError(
          "This reset link has expired or is invalid. Please request a new password reset."
        );
      }
    } catch (error) {
      setError("Failed to verify reset token. Please try again.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setMessage("");
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!validatePassword(form.password)) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Password reset successfully! Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(data.message || "Failed to reset password.");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!tokenValid && !error) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
        <div
          className="card shadow-sm p-4"
          style={{ maxWidth: 400, width: "100%" }}
        >
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Verifying reset link...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-sm p-4"
        style={{ maxWidth: 400, width: "100%" }}
      >
        <h3 className="text-center mb-4 fw-bold">Reset Password</h3>

        {error ? (
          <div className="text-center">
            <div className="text-danger mb-3">{error}</div>
            <button
              className="btn"
              style={{ backgroundColor: "#5a48dc", color: "white" }}
              onClick={() => navigate("/login")}
            >
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off">
            <AuthInput
              label="New Password"
              name="password"
              type="password"
              value={form.password}
              placeholder="Enter new password"
              onChange={handleChange}
            />
            <AuthInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              placeholder="Confirm new password"
              onChange={handleChange}
            />

            <button
              className="btn w-100"
              type="submit"
              disabled={loading}
              style={{ backgroundColor: "#5a48dc", color: "white" }}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            {message && (
              <div className="text-center mt-3 text-success">{message}</div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
