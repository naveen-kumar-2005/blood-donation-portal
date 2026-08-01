import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || "Could not create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page--center">
      <div className="auth-card">
        <p className="auth-card__eyebrow">Join LifeLine</p>
        <h1 className="auth-card__title">Create your account</h1>
        <p className="auth-card__subtitle">
          Register to add your donor profile and stay reachable for people who need blood.
        </p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__group">
            <label htmlFor="name" className="form__label">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              className="form__input"
              value={formData.name}
              onChange={handleChange}
              placeholder="Jordan Rivera"
            />
            {errors.name && <span className="form__error">{errors.name}</span>}
          </div>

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
              placeholder="At least 6 characters"
            />
            {errors.password && <span className="form__error">{errors.password}</span>}
          </div>

          <div className="form__group">
            <label htmlFor="confirmPassword" className="form__label">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="form__input"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
            />
            {errors.confirmPassword && (
              <span className="form__error">{errors.confirmPassword}</span>
            )}
          </div>

          {submitError && <p className="form-error">{submitError}</p>}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>

        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
