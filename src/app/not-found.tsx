import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell page">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>
        Nothing here<span className="accent">.</span>
      </h1>
      <p className="page-intro">This page may have moved or never existed.</p>
      <Link className="button primary" href="/">
        Back to home →
      </Link>
    </div>
  );
}
