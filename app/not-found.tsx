import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap missing" id="main">
      <h1>
        Page not found<em>.</em>
      </h1>
      <p>This page is unavailable.</p>
      <Link className="button dark" href="/">
        Return to portfolio
      </Link>
    </main>
  );
}
