"use client";

import Link from "next/link";
import { useState } from "react";
import {
  validateLoginInput,
  validateEmail,
  validatePassword,
} from "../utils/validate";

export default function SignInPage() {
  const formInputData = {
    userName: "",
    password: "",
  };
  const [formData, setFormData] = useState(formInputData);
  // State to store validation error messages
  const [errors, setErrors] = useState({});

  // Handle Change Function
  const handleChange = (e) => {
    // Get the field and the value
    const { name, value } = e.target;
    // console.log(e.name, e.value);
    // Keep all extisting data, and Change only the field you are on.
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  // Handle Submit Function
  const handleSubmit = (e) => {
    e.preventDefault();

    const loginValidation = validateLoginInput(formData);
    let newErrors = { ...loginValidation.errors };

    if (formData.userName.trim() && !validateEmail(formData.userName)) {
      newErrors.userName = `Please enter a valid email address, e.g. mail@example.com`;
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Sign in form is valid");
    }
  };

  return (
    <section className="sign-in-section">
      <div className="sign-in-card">
        <h2 className="sign-in-heading">
          <i className="fa-solid fa-right-to-bracket"></i> Sign In
        </h2>

        <form onSubmit={handleSubmit} className="sign-in-form">
          {/* Email Input */}
          <div className="sign-in-form-group">
            <label htmlFor="user-name-email">Email Address</label>
            <input
              className={`input-email ${errors.userName ? "input-error" : ""}`}
              id="user-name-email"
              name="userName"
              type="email"
              value={formData.userName}
              onChange={handleChange}
              placeholder="Please enter your email"
            />
            {errors.userName && (
              <p className="error-message">{errors.userName}</p>
            )}
          </div>
          {/* Password Input */}
          <div className="sign-in-form-group">
            <label htmlFor="password">Password</label>
            <input
              className={`input-password ${errors.password ? "input-error" : ""}`}
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Please enter your password"
            />
            {errors.password && (
              <p className="error-message">{errors.password}</p>
            )}
            <p
              className="password-hint"
              style={{ fontSize: "0.7rem", color: "#6b7280" }}
            >
              Hint: For best security, passowrds should be at least 8 characters
              and include uppercase, lowercase, numbers, and symbols.
            </p>
          </div>
          {/* Remember-Me Input */}
          <div className="sign-in-form-group-remember-me">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>
          {/* Forget Password Link */}
          <Link href="#" className="forget-password">
            Forget Password?
          </Link>
          {/* Sign In Button */}
          <button type="submit" className="sign-in-btn">
            Sign In
          </button>
        </form>
        {/* Register Now Link */}
        <p className="sign-in-text">
          Don't you have an account?{" "}
          <Link href="/sign-up" className="sign-in-link">
            Register Now!
          </Link>
        </p>
      </div>
    </section>
  );
}
