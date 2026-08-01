import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page--center">
      <div className="auth-card">
        <p className="auth-card__eyebrow">Welcome back</p>
        <h1 className="auth-card__title">Log in</h1>
        <p className="auth-card__subtitle">
          Sign in to manage your donor profile and reach people who need help.
        </p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__group">
            <label htmlFor="email" className="form__label">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form__input"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && <span className="form__error">{errors.email}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="password" className="form__label">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form__input"
              value={formData.password}
              onChange={handleChange}
              placeholder="Your password"
            />
            {errors.password && <span className="form__error">{errors.password}</span>}
          </div>

          {submitError && <p className="form-error">{submitError}</p>}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="auth-card__footer">
          New to LifeLine? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
