import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "80vh", display: "grid", alignItems: "center", background: "var(--bg-soft)" }}>
      <div className="container">
        <p style={{ color: "var(--red)", fontWeight: 700, letterSpacing: ".2em" }}>404</p>
        <h1 style={{ fontSize: "clamp(2.4rem,6vw,4.5rem)", margin: "10px 0 18px" }}>Page not found</h1>
        <p style={{ marginBottom: 28 }}>The page you are looking for has moved or doesn’t exist.</p>
        <Link href="/" className="btn btn-red">Back to home</Link>
      </div>
    </section>
  );
}
