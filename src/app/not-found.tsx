import Link from "next/link";

export default function NotFound() {
  return (
    <section className="missing-page">
      <h1 className="broadcast-title">Page not found</h1>
      <p>This address doesn’t match a page in the portfolio.</p>
      <Link className="broadcast-button" href="/">Back to the homepage</Link>
    </section>
  );
}
