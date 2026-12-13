"use client";

import Link from "next/link";

export default function SignInPage() {
  return (
    <section className="sign-in-section">
      <div className="sign-in-card">
        <h2 className="sign-in-heading">
          <i className="fa-solid fa-right-to-bracket"></i> Sign In
        </h2>

        <form className="sign-in-form">
          {/* Email Input */}
          <div className="sign-in-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Please enter your email"
            />
          </div>
          {/* Password Input */}
          <div className="sign-in-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Please enter your password"
            />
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
