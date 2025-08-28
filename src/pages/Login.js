import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginAsync } from "../redux/user-slice";
import AuthInput from "../components/common/AuthInput";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isLoggedIn } = useSelector((state) => state.user);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, [isLoggedIn, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    // Simple email regex
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const validateGmail = (email) => {
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return gmailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError("");
    if (!validateEmail(form.email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    dispatch(loginAsync({ email: form.email, password: form.password }));
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-sm p-4 "
        style={{ maxWidth: 400, width: "100%" }}
      >
        <h3 className="text-center mb-4 fw-bold">Log in</h3>
        {showForgot ? (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setForgotMsg("");
              setForgotError("");
              if (!forgotEmail) {
                setForgotError("Please enter your email.");
                return;
              }

              if (!validateGmail(forgotEmail)) {
                setForgotError(
                  "Please enter a valid Gmail address (e.g., yourname@gmail.com)"
                );
                return;
              }
              try {
                const res = await fetch(
                  "http://localhost:5000/api/forgot-password",
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: forgotEmail.trim() }),
                  }
                );

                console.log("Response status:", res.status);
                const data = await res.json();

                if (res.ok) {
                  setForgotMsg(
                    "Password reset link has been sent to your email address."
                  );
                } else if (res.status === 400) {
                  setForgotError(data.message || "Invalid email format.");
                } else if (res.status === 404) {
                  setForgotError(data.message || "Email is not registered.");
                } else {
                  setForgotError(data.message || "Failed to send reset link.");
                }
              } catch (err) {
                console.error("Network or server error:", err);
                setForgotError("Network error. Please try again later.");
              }
            }}
            autoComplete="off"
          >
            <div className="mb-3">
              <AuthInput
                label="Email"
                type="email"
                value={forgotEmail}
                placeholder="Enter your Gmail address"
                onChange={(e) => {
                  setForgotEmail(e.target.value);
                  setForgotError("");
                }}
              />
            </div>
            {forgotError && (
              <div className="text-danger text-center small my-1">
                {forgotError}
              </div>
            )}
            <button
              className="btn w-100"
              type="submit"
              style={{ backgroundColor: "#5a48dc", color: "white" }}
            >
              Send Reset Link
            </button>
            <button
              type="button"
              className="btn btn-link w-100 mt-2"
              onClick={() => {
                setShowForgot(false);
                setForgotMsg("");
              }}
            >
              Back to Login
            </button>
            {forgotMsg && (
              <div className="text-center mt-3 text-success">{forgotMsg}</div>
            )}
          </form>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off">
            <AuthInput
              label="Email"
              name="email"
              type="email"
              value={form.email}
              placeholder="Enter your email"
              onChange={handleChange}
              error={emailError}
            />
            <div className="m-0 p-0">
              <div className="d-flex justify-content-between  ">
                <div className="form-label ">Password</div>
                <button
                  type="button"
                  className="small text-primary text-decoration-none btn btn-link "
                  style={{ fontSize: "0.9rem" }}
                  onClick={() => setShowForgot(true)}
                >
                  Forgot password?
                </button>
              </div>
              <input
                name="password"
                type="password"
                className={`form-control${
                  error && error.password ? " is-invalid" : ""
                } mb-3`}
                value={form.password}
                placeholder="Enter your password"
                onChange={handleChange}
              />
            </div>
            <button
              className="btn  w-100"
              type="submit"
              disabled={loading}
              style={{ backgroundColor: "#5a48dc", color: "white" }}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
            {error && (
              <div className="text-center mt-3 text-danger">{error}</div>
            )}
          </form>
        )}
        <div className="text-center mt-3">
          Don't have an account? <a href="/register">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
