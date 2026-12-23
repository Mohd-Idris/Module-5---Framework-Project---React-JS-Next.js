"use client";
import Link from "next/link";
import { useState } from "react";
import {
  validateFullName,
  validateEmail,
  validatePassword,
} from "@/app/utils/validate";

export default function SignUpPage() {
  //
  const formInputData = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  };

  const [formData, setFormData] = useState(formInputData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    const nameTrimmed = formData.fullName.trim();
    const emailTrimmed = formData.email.trim();
    const passwordTrimmed = formData.password.trim();

    // Validate Full Name
    if (!nameTrimmed) {
      newErrors.fullName = "Full Name is Required";
    } else if (!validateFullName(nameTrimmed)) {
      newErrors.fullName = "Please enter a valid full name";
    }
    // Validate Email
    if (!emailTrimmed) {
      newErrors.email = "Email is Required";
    } else if (!validateEmail(emailTrimmed)) {
      newErrors.email = "Please enter a valid email address";
    }
    // Validate Password
    if (!passwordTrimmed) {
      newErrors.password = "Password is Required";
    } else if (!validatePassword(passwordTrimmed)) {
      newErrors.password =
        "Password must be at least 8 characters, containing letters & numbers";
    }
    // Validate Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Vlidate Terms & Conditions
    if (!formData.terms) {
      newErrors.terms = "You must agree the terms & conditions first";
    }

    setErrors(newErrors);
    // If there is no any errors
    if (Object.keys(newErrors).length === 0) {
      console.log("Sign up form is valid", formData);
      // Later on, the data will be sent to backend
      setFormData(formInputData);
    }
  };
  return (
    <section className="sign-up-section">
      <div className="sign-up-card">
        <h2 className="sign-up-heading">
          <i className="fa-solid fa-user-plus"></i> Create New Account
        </h2>

        <form className="sign-up-form" onSubmit={handleSubmit}>
          {/* Full Name Input */}
          <div className="sign-up-form-group">
            <label htmlFor="full-name">Full Name</label>
            <input
              className={`input-fullName ${errors.fullName ? "input-error" : ""}`}
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Please enter your full name"
            />
            {errors.fullName && (
              <p className="error-message">{errors.fullName}</p>
            )}
          </div>
          {/* Email Input */}
          <div className="sign-up-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              className={`input-email ${errors.email ? "input-error" : ""}`}
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Please enter your email"
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          {/* Password Input */}
          <div className="sign-up-form-group">
            <label htmlFor="password">Password</label>
            <input
              className={`input-passowrd ${errors.password ? "input-error" : ""}`}
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Please enter your password"
            />
            {errors.password && (
              <p className="error-message">{errors.password}</p>
            )}
          </div>
          {/* Confirm Password Input */}
          <div className="sign-up-form-group">
            <label htmlFor="password">Confirm Password</label>
            <input
              className={`input-confirmPassword ${errors.confirmPassword ? "input-error" : ""}`}
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Please confirm your password"
            />
            {errors.confirmPassword && (
              <p className="error-message">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms & Conditions Input */}
          <div className="sign-up-form-group-terms">
            <input
              className={`checkbox-terms ${errors.terms ? "checkbox-error" : ""}`}
              type="checkbox"
              id="terms"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label className="chechbox-terms" htmlFor="terms">
              I agree to the term and conditions
            </label>
          </div>
          {errors.terms && (
            <p className="terms-error-message">{errors.terms}</p>
          )}
          {/* Sign Up Button */}
          <button type="submit" className="sign-up-btn">
            Sign Up
          </button>
        </form>
        {/* Already Have account Link */}
        <p className="sign-up-text">
          Already have an account?{" "}
          <Link href="/sign-in" className="sign-up-link">
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}
