"use clients";
import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="not-found-page-container">
        <h1 className="not-found-page-heading">404</h1>
        <h2 className="not-found-page-sub-heading">Page not found</h2>
        <p className="not-found-page-text">
          Oops! The page you're looking for doesn't exist or may have been
          moved.
        </p>

        <div className="not-found-page-links-container">
          <Link href="/" className="not-found-page-link">
            <i className="fa-solid fa-home"></i> Go to Home Page
          </Link>
        </div>
      </div>
    </section>
  );
}
