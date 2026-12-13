"use client";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <section className="sign-up-section">
      <div className="sign-up-card">
        <h2 className="sign-up-heading">
          <i className="fa-solid fa-user-plus"></i> Create New Account
        </h2>

        <form className="sign-up-form">
          {/* Full Name Input */}
          <div className="sign-up-form-group">
            <label htmlFor="full-name">Full Name</label>
            <input
              type="text"
              id="full-name"
              placeholder="Please enter your full name"
            />
          </div>
          {/* Email Input */}
          <div className="sign-up-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Please enter your email"
            />
          </div>
          {/* Password Input */}
          <div className="sign-up-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Please enter your password"
            />
          </div>
          {/* Confirm Password Input */}
          <div className="sign-up-form-group">
            <label htmlFor="password">Confirm Password</label>
            <input
              type="password"
              id="password"
              placeholder="Please confirm your password"
            />
          </div>

          {/* Terms & Conditions Input */}
          <div className="sign-up-form-group-terms">
            <input type="checkbox" id="terms" />
            <label htmlFor="terms">I agree to the term and conditions</label>
          </div>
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
